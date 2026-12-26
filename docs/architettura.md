# Architettura

App a pagina singola in React e TypeScript, senza server. Lo stato sta in Redux Toolkit e viene salvato nel browser.

```
src/
  assets/       regole del gioco, salvataggi, voce, immagini, Smorfia
  components/   elementi riutilizzati
  views/        una cartella per pagina: home, caller-view, tv-view, player-view, card-constructor, print-view
  slice/        stato: caller, player, modal
  locales/      testi nelle quattro lingue
public/         manifest, icone e screenshot
```

## Convenzioni

- Ogni componente o vista ha un `index.tsx`, che legge lo stato e gestisce le azioni, e un file con il suo nome, che si occupa solo dell'aspetto. Lo stile sta nel modulo SCSS accanto.
- Le regole del gioco sono funzioni senza interfaccia, in `src/assets`, e hanno un test accanto.
- I colori si prendono da quelli esistenti. Per i testi piccoli si usa `--readable-red`, su legno con `--light-glow`.

## Stato

| Slice | Contenuto | Salvato |
| --- | --- | --- |
| `caller` | numeri estratti e da estrarre, premi assegnati, Smorfia mode | sì |
| `player` | cartelle, spunte, tombola in corso | sì, finché la partita è aperta |
| `modal` | finestra aperta | no |

`src/store.ts` salva a ogni cambiamento e ricarica all'avvio. Quello che arriva dal browser viene sempre controllato prima di essere usato (`src/assets/game-storage.ts`).

Due finestre aperte sullo stesso dispositivo restano allineate: quando una salva, l'altra riceve l'evento `storage` e aggiorna `caller`. La chiamata automatica e la voce restano invece della finestra che le ha avviate.

## Schermo e immagini

- Lo sfondo è un'immagine vera in `index.html`, non un `background-image`: il browser sceglie da solo la misura giusta tra otto e la carica per prima.
- Il titolo è già scritto in `index.html`, con le sue lettere incluse nel foglio di stile: compare prima ancora che parta l'app.
- La home è nel file principale. Le altre pagine sono file separati, caricati da `src/views/index.ts` appena il browser è libero.
- `src/assets/cards-layout.ts` prova tutte le disposizioni delle cartelle nello spazio libero e tiene quella con i numeri più grandi. Regola fissa: **tutte le cartelle in gioco stanno sempre a schermo insieme**, in verticale e in orizzontale. Se manca spazio si rimpiccioliscono le caselle, la pagina non scorre mai.
- `Rubik Numbers` è la versione piena di Rubik Maps, ridotta alle sole cifre. Va usata per ogni numero da leggere al volo.
- I contorni dei testi usano `--light-glow` e `--brown-glow`: aloni sovrapposti a mano su Safari quasi non si vedono.

## Codice cartella

Una striscia di sei cartelle nasce da un numero: `createStrip` usa un generatore ripetibile (`src/assets/random.ts`) al posto di `Math.random`. Il codice contiene quel numero, quindi la cartella si ricostruisce ovunque, senza archivi né rete.

**Attenzione:** cambiare `createStrip`, `getCardStructure`, `shuffle` o `createRandom` rende inutili i codici già stampati. Un test con una cartella di riferimento avvisa se succede.

## Voce

La logica della chiamata è in `src/assets/useCaller.tsx`, comune a tenitore e TV. `src/assets/speech-helpers.ts` usa la sintesi vocale del dispositivo. Ogni chiamata interrompe la precedente. Numero e significato sono letti nella lingua scelta, la Smorfia in italiano.

## Pubblicazione

L'app vive sotto `/taglialatombola/`: l'indirizzo è in `vite.config.ts` e in `public/manifest.json`. Il service worker viene creato durante la build.
