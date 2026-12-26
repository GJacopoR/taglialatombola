# Architettura

App a pagina singola in React e TypeScript, senza server. Lo stato sta in Redux Toolkit e viene salvato nel browser.

```
src/
  assets/       regole del gioco, salvataggi, voce, immagini, Smorfia
  components/   elementi riutilizzati
  views/        una cartella per pagina: home, caller-view, player-view, card-constructor
  slice/        stato: caller, player, modal
  locales/      testi nelle quattro lingue
public/         manifest, icone e screenshot
resources/      immagini tenute da parte, non pubblicate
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

## Voce

`src/assets/speech-helpers.ts` usa la sintesi vocale del dispositivo. Ogni chiamata interrompe la precedente. Numero e significato sono letti nella lingua scelta, la Smorfia in italiano.

## Pubblicazione

L'app vive sotto `/taglialatombola/`: l'indirizzo è in `vite.config.ts` e in `public/manifest.json`. Il service worker viene creato durante la build.
