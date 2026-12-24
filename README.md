# GattoKart

Kart 3D nel browser: 40 piloti, 20 piste e 10 superpoteri, con grafica Three.js e nessuna build.

Tutto il gioco sta in un solo file, `index.html`: HTML, CSS, JavaScript e le librerie (Three.js r149
e PeerJS 1.5.4) sono già inclusi dentro. Non servono installazioni né server.

## Modalità

- **Gara singola**: corri da solo contro 7 avversari gestiti dal computer. Puoi guardare la gara
  dal menu o cambiare visuale.
- **Gran Premio**: cinque coppe (Stella, Cometa, Pianeta, Nebulosa, Galassia). Ogni coppa ha 4 gare,
  i punti vanno dal 15 al 1º posto e la classifica si somma tappa dopo tappa.
- **Multigiocatore**: crea una stanza con codice e gioca con gli amici. Si può usare il gruppo già
  formato, aggiungere NPC nei posti liberi, e chi arriva a gara iniziata prende il posto di un NPC.

## Comandi

| Azione | Tastiera | Controller | Telefono |
|---|---|---|---|
| Sterza | Frecce | Levetta / croce | Joystick a sinistra |
| Accelera | Su / W | A o RT | Automatico |
| Frena | Giù / S | B o LT | Pulsante ▼ |
| Derapa | Spazio | RB o LB | Pulsante 💨 |
| Oggetto | E o Invio | X o Quadrato | Pulsante 🎁 |
| Superpotere | Q | Y o Triangolo | Pulsante ⚡ |
| Visuale | C | Select | Pulsante 📷 |
| Pausa / audio | P / M | Start | Pulsante ⏸ |

## Contenuti

- **Piloti**: 40, ognuno con colore della pelle, tuta, kart e tratto del volto.
- **Piste**: 20, con temi diversi (prato, deserto, neve, spiaggia, vulcano, notte, spazio,
  caramella, giungla, autunno).
- **Superpoteri**: Nitro Estremo, Bolla Scudo, Onda d'Urto, Ferma Tempo, Scia di Fuoco,
  Teletrasporto, Tris di Razzi, Gigante, Calamita Turbo, Ali Turbo.
- **Grafica**: automatica oppure a scelta tra bassa, media, alta e ultra.
- **Salvataggi**: le preferenze restano in `localStorage` del browser.

## Giocare in locale

Apri `index.html` con il browser, oppure avvia un server statico nella cartella:

```
npx serve .
```

## Pubblicazione

Il sito è pubblicato con GitHub Pages dal ramo `main`, cartella principale:
https://gattoita-lab.github.io/GattoKart/
