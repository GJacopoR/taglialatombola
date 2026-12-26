# 1. Partita salvata nel browser

**Stato:** accettata

## Contesto

Una ricarica o la chiusura dell'app da parte del telefono cancellava la partita.

## Decisione

Tenitore e giocatore vengono salvati in `localStorage`, con due chiavi separate, a ogni cambiamento. Del tenitore si salvano solo i numeri usciti. I dati letti vengono controllati e, se non validi, ignorati.

## Conseguenze

- La partita sopravvive a ricariche e chiusure, senza server né account.
- Il salvataggio è per browser: una partita aperta in una scheda si ritrova anche nelle altre. Per chiamare e giocare insieme servono due dispositivi o due browser.
- Le chiavi sono diverse da quelle della versione originale, che sta sullo stesso dominio: le cartelle salvate lì non vengono riprese.
