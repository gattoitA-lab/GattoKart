// GattoKart relay: piccolo server WebSocket gratuito (Cloudflare Workers + Durable Objects).
// Una stanza per codice. L'host manda i messaggi a tutti o a un ospite; gli ospiti mandano solo all'host.
// Protocollo:
//   client -> relay:  {to: 'all' | 'host' | '<id ospite>', m: <messaggio>}
//   relay -> host:    {t: 'join', id} | {t: 'msg', id, m} | {t: 'leave', id} | {t: 'err', why}
//   relay -> ospite:  {t: 'msg', m} | {t: 'no', why} | {t: 'err', why}

const ROOM = /^[A-Z0-9]{5}$/;
const MAX_GUESTS = 8;
const MAX_LEN = 65536;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/health') return new Response('ok', { headers: { 'content-type': 'text/plain' } });
    const room = (url.searchParams.get('room') || '').toUpperCase();
    const role = url.searchParams.get('host') ? 'host' : url.searchParams.get('guest') ? 'guest' : '';
    if (!ROOM.test(room) || !role) return new Response('bad request', { status: 400 });
    if ((req.headers.get('upgrade') || '').toLowerCase() !== 'websocket') return new Response('websocket only', { status: 426 });
    const stub = env.ROOMS.get(env.ROOMS.idFromName(room));
    return stub.fetch(req);
  }
};

export class Room {
  constructor(ctx) { this.ctx = ctx; }

  fetch(req) {
    const url = new URL(req.url);
    const pair = new WebSocketPair();
    const client = pair[0], server = pair[1];
    if (url.searchParams.get('host')) {
      if (this.ctx.getWebSockets('host').length) {
        this.ctx.acceptWebSocket(server, ['rejected']);
        send(server, { t: 'err', why: 'Codice già in uso. Riprova.' });
        server.close(4002, 'room in use');
      } else {
        this.ctx.acceptWebSocket(server, ['host']);
      }
      return new Response(null, { status: 101, webSocket: client });
    }
    const host = this.ctx.getWebSockets('host')[0];
    if (!host) {
      this.ctx.acceptWebSocket(server, ['rejected']);
      send(server, { t: 'no', why: 'Nessun gruppo con quel codice. Controlla il codice.' });
      server.close(4004, 'no room');
      return new Response(null, { status: 101, webSocket: client });
    }
    const guests = this.ctx.getWebSockets('guest');
    if (guests.length >= MAX_GUESTS) {
      this.ctx.acceptWebSocket(server, ['rejected']);
      send(server, { t: 'no', why: 'Il gruppo è pieno (8 giocatori).' });
      server.close(4005, 'full');
      return new Response(null, { status: 101, webSocket: client });
    }
    let id = (url.searchParams.get('id') || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 16);
    if (!id) id = Math.random().toString(36).slice(2, 10);
    if (guests.some(g => (g.deserializeAttachment() || {}).id === id)) id += Math.random().toString(36).slice(2, 6);
    this.ctx.acceptWebSocket(server, ['guest']);
    server.serializeAttachment({ id });
    send(host, { t: 'join', id });
    return new Response(null, { status: 101, webSocket: client });
  }

  webSocketMessage(ws, raw) {
    if (typeof raw !== 'string' || raw.length > MAX_LEN) return;
    let msg;
    try { msg = JSON.parse(raw); } catch (e) { return; }
    if (!msg || typeof msg !== 'object' || msg.m == null) return;
    const tags = this.ctx.getTags(ws);
    if (tags.includes('host')) {
      const data = JSON.stringify({ t: 'msg', m: msg.m });
      if (msg.to === 'all') {
        for (const g of this.ctx.getWebSockets('guest')) sendRaw(g, data);
      } else if (typeof msg.to === 'string') {
        for (const g of this.ctx.getWebSockets('guest')) {
          if ((g.deserializeAttachment() || {}).id === msg.to) { sendRaw(g, data); break; }
        }
      }
    } else if (tags.includes('guest')) {
      const host = this.ctx.getWebSockets('host')[0];
      const id = (ws.deserializeAttachment() || {}).id;
      if (host && id) send(host, { t: 'msg', id, m: msg.m });
    }
  }

  webSocketClose(ws, code, reason) {
    const tags = this.ctx.getTags(ws);
    if (tags.includes('host')) {
      // l'host è uscito: avvisa gli ospiti e chiudi i loro socket
      for (const g of this.ctx.getWebSockets('guest')) { send(g, { t: 'no', why: "L'host ha chiuso il gruppo." }); try { g.close(4001, 'host left'); } catch (e) { } }
    } else if (tags.includes('guest')) {
      const id = (ws.deserializeAttachment() || {}).id;
      const host = this.ctx.getWebSockets('host').find(h => h !== ws);
      if (host && id) send(host, { t: 'leave', id });
    }
    try { ws.close(1000, 'bye'); } catch (e) { }
  }

  webSocketError(ws) {
    try { ws.close(1011, 'error'); } catch (e) { }
  }
}

function send(ws, m) { try { ws.send(JSON.stringify(m)); } catch (e) { } }
function sendRaw(ws, s) { try { ws.send(s); } catch (e) { } }
