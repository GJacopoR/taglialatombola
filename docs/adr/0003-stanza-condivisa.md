# 3. Stanza condivisa tra dispositivi

**Stato:** proposta, da decidere

## Contesto

Tenitore e giocatori non sono collegati, quindi le vincite si controllano a voce. Una stanza da aprire con un codice QR è la funzione che più giustifica un prezzo, ma richiede un servizio in rete.

## Alternative

| Soluzione | Vantaggi | Svantaggi |
| --- | --- | --- |
| Servizio in tempo reale già pronto | poco codice, scala da solo | costo variabile, dipendenza da un fornitore, dati da dichiarare nella privacy |
| Server WebSocket proprio | controllo completo, costo prevedibile | va gestito, sorvegliato e protetto, soprattutto a Natale |
| Collegamento diretto tra dispositivi (WebRTC) | quasi nessun costo | meno affidabile su reti diverse, serve comunque un servizio per incontrarsi |

## Proposta

Partire da un servizio già pronto con sede dei dati in Europa, stanze temporanee e nessun account. Il tenitore resta l'unico a estrarre; i giocatori ricevono i numeri e la verifica delle vincite usa le stesse funzioni di `src/assets/prizes.ts`. Il gioco senza connessione deve continuare a funzionare com'è.

## Da decidere

- fornitore e spesa massima mensile;
- numero massimo di giocatori per stanza;
- cosa è gratuito e cosa a pagamento.
