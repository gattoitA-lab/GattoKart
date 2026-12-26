# GattoKart

Kart 3D nel browser: 49 piloti, 32 piste e 10 superpoteri, con grafica Three.js e nessuna build.

Tutto il gioco sta in un solo file, `index.html`: HTML, CSS, JavaScript e la libreria Three.js r149
sono già inclusi dentro. Non servono installazioni né build. Per l'online c'è un piccolo server di
collegamento (relay) gratuito nella cartella `relay/`, già pubblicato su Cloudflare.

## Modalità

- **Gara singola**: corri da solo contro 7 avversari gestiti dal computer. Puoi guardare la gara
  dal menu o cambiare visuale.
- **Gran Premio**: otto coppe (Stella, Cometa, Pianeta, Nebulosa, Galassia, Gatto, Micio, Fusa).
  Ogni coppa ha 4 gare, i punti vanno dal 15 al 1º posto e la classifica si somma tappa dopo tappa.
- **Multigiocatore**: crea una stanza con codice e gioca con gli amici, anche su reti diverse
  (per esempio telefono in 4G e PC su Wi-Fi). Si può usare il gruppo già
  formato, aggiungere NPC nei posti liberi, e chi arriva a gara iniziata prende il posto di un NPC.

## Scelte casuali

- **Pilota casuale**: nel picker c'è la carta **🎲 Casuale**. In ogni gara esce un pilota diverso.
- **Pista casuale**: nel picker delle piste c'è la carta **🎲 Pista casuale**; con "Corri ancora" la
  pista viene sorteggiata di nuovo. Nel Gran Premio c'è **🎲 Coppa casuale**.
- **Gruppo**: l'host può scegliere **🎲 Pista casuale**, che sorteggia la pista a ogni gara.

## Il gruppo (multigiocatore)

Nella lobby:

- **🎨 Cambia personaggio**: ogni giocatore può cambiare pilota, anche dopo essere entrato nel
  gruppo. Può anche scegliere **🎲 Casuale** e avere un pilota a sorte a ogni gara. Un pilota già
  scelto da un altro giocatore non si può prendere.
- **🎁 Oggetti**: l'host sceglie quali oggetti possono uscire dalle casse in gara (per esempio solo
  Turbo e Razzo). Con **Nessuno** le casse spariscono. La scelta vale per tutto il gruppo.
- **🗺️ Pista**: l'host sceglie la pista, oppure **🎲 Pista casuale**.
- **NPC**: l'host decide se riempire i posti liberi con NPC, la loro difficoltà, e se chi arriva a
  gara iniziata prende il posto di un NPC.

## Comandi

| Azione | Tastiera | Controller | Telefono |
|---|---|---|---|
| Sterza | ← → o A D | Levetta / croce | Joystick, oppure inclina il dispositivo |
| Accelera | ↑ o W | A o RT | Automatico |
| Frena / indietro | ↓ o S | B o LT | Pulsante ▼ |
| Derapa | Spazio | RB o LB | Pulsante 💨 |
| Oggetto | E o Invio | X o Quadrato | Pulsante 🎁 |
| Superpotere | Q | Y o Triangolo | Pulsante ⚡ |
| Visuale | C | Select | Pulsante 📷 |
| Guarda dietro (tieni premuto) | V, B o tasto centrale | Levetta destra giù o R3 | Pulsante 👀 |
| Pausa / audio | P / M | Start | Pulsante ⏸ |
| Mouse | Tasto sinistro: accelera · Tasto destro: frena e va indietro | | |

Sul telefono o tablet puoi sterzare anche inclinando il dispositivo a destra o a sinistra, come un
volante: l'opzione **📱 Sterza inclinando il dispositivo** è in **Comandi e opzioni** (accesa di
default sui dispositivi touch). All'inizio di ogni gara la posizione in cui tieni il dispositivo
diventa il centro dello sterzo.

## Contenuti

- **Piloti**: 49, ognuno con colore della pelle, tuta, kart e modello 3D. Tra i nuovi: Lottatore,
  Maestro Spada, Marciante, Eroe Cubi, Esploratore, Rapper, Fantasmino, Cubotto e i Cubi. Il Cubo
  ha 4 stili (Sorriso, Gelatina, Vulcano, Dado) con lo stesso pilota.
- **Visuali**: 5, tra cui la vista dall'abitacolo con mani e piedi. Tieni premuto il tasto per
  guardare dietro: il pilota gira il busto e la testa.
- **Piste**: 32, con 12 temi diversi: prato, deserto, neve, spiaggia, vulcano, notte, spazio,
  caramella, giungla, autunno, savana e aurora.
- **Oggetti**: 23, tra cui Turbo, Triplo turbo, Turbo d'oro, Razzo, Sfera, Tris di sfere, Buccia,
  Tris di bucce, Olio, Bomba, Buco nero, Scudo, Stella, Fulmine, Gelo, Inchiostro, Comandi
  invertiti, Fantasma ladro, Super salto, Calamita, Tornado, Mega razzo e Cometa al primo.
- **Superpoteri**: Nitro Estremo, Bolla Scudo, Onda d'Urto, Ferma Tempo, Scia di Fuoco,
  Teletrasporto, Tris di Razzi, Gigante, Calamita Turbo, Ali Turbo.
- **Grafica**: automatica oppure a scelta tra bassa, media, alta e ultra.
- **Salvataggi**: le preferenze restano in `localStorage` del browser.

## Giocare in locale

Apri `index.html` con il browser, oppure avvia un server statico nella cartella:

```
npx serve .
```

## Online: il server relay (`relay/`)

L'online passa da un piccolo server WebSocket in `relay/worker.js` (Cloudflare Workers + Durable
Objects, piano gratuito). Ogni codice gruppo è una stanza: l'host manda i messaggi a tutti o a un
singolo giocatore, gli ospiti mandano i comandi all'host.

- Indirizzo del server: costante `RELAY_URL` in `index.html` (si può cambiare senza modificare il
  file aggiungendo `?relay=wss://...` all'indirizzo della pagina).
- Per pubblicarlo: nella cartella `relay/` esegui `npx wrangler deploy` (serve un account
  Cloudflare gratuito) e copia l'indirizzo `*.workers.dev` che stampa in `RELAY_URL`.
- Prova locale: `npx wrangler dev` nella cartella `relay/`, poi apri il gioco con
  `?relay=ws://127.0.0.1:8787`.

## Pubblicazione

Il sito è pubblicato con GitHub Pages dal ramo `main`, cartella principale:
https://gattoita-lab.github.io/GattoKart/

C'è anche un secondo indirizzo su Cloudflare Workers (solo il gioco, cartella `site/`):
https://gattokart.francypanda2014.workers.dev

Per aggiornarlo, dopo aver modificato `index.html`:

```
cp index.html site/public/index.html
cd site && npx wrangler deploy
```
