# 2. Uso senza connessione

**Stato:** accettata

## Contesto

L'app si installava ma non si apriva senza rete, proprio il caso di una casa affollata o in montagna.

## Decisione

`vite-plugin-pwa` crea un service worker che conserva l'app intera, font compresi, e si aggiorna da solo. Il manifest resta scritto a mano in `public`.

## Conseguenze

- Dopo la prima apertura non serve più la rete, e nessuna richiesta va a server esterni.
- Dopo un rilascio la nuova versione viene scaricata in sottofondo e compare alla riapertura successiva: una partita in corso non viene interrotta.
- Gli sfondi più grandi (2560 e 3840) si conservano solo sugli schermi che li usano.
- Ogni nuova risorsa pesa sul primo caricamento: le immagini vanno tenute piccole.
