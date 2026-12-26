# 3. Stanza condivisa tra dispositivi

**Stato:** direzione decisa, sviluppo rimandato

## Contesto

Tenitore e giocatori non sono collegati, quindi le vincite si controllano a voce. Una stanza condivisa porterebbe i numeri sui telefoni e verificherebbe le vincite da sola.

## Decisione

Solo collegamento diretto tra i dispositivi, con WebRTC. Nessun server di gioco, nessun account, nessun dato conservato da altri. Sono quindi esclusi i servizi in tempo reale già pronti e un server WebSocket proprio.

Il tenitore resta l'unico a estrarre. La verifica delle vincite usa le funzioni di `src/assets/prizes.ts`. Il gioco senza stanza continua a funzionare com'è.

## Da decidere prima di iniziare

Due dispositivi, per collegarsi direttamente, devono prima scambiarsi un invito e una risposta. Può avvenire in due modi:

| Scambio | Vantaggi | Svantaggi |
| --- | --- | --- |
| Due codici QR: il giocatore inquadra il tenitore, poi il tenitore inquadra il giocatore | nessun servizio esterno, funziona anche senza internet | due inquadrature per ogni giocatore, serve la fotocamera |
| Un codice QR e un piccolo servizio usato solo per presentarsi | una sola inquadratura | serve internet all'inizio e un servizio da mantenere |

## Limiti noti

- Tutti sulla stessa rete Wi-Fi: è il caso normale, in casa. Alcune reti pubbliche o per ospiti impediscono ai dispositivi di vedersi.
- Se il telefono del tenitore va in pausa, i collegamenti cadono e vanno ripresi.
- Il numero massimo di giocatori va misurato sui telefoni veri.
