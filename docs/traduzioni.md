# Traduzioni e Smorfia

## Testi dell'app

Sono in `src/locales`, un file per lingua. L'italiano è il modello: se in un'altra lingua manca un testo, la build si ferma.

Le parti tra doppie graffe, come `{{CARD}}`, vanno lasciate identiche: vengono sostituite durante il gioco.

## Smorfia

È in `src/assets/smorfia.json`, una voce per numero:

| Campo | Contenuto |
| --- | --- |
| `pronunciation` | il numero in napoletano, scritto per farlo leggere bene a una voce italiana |
| `smorfia_meaning` | il significato in napoletano, mostrato e letto |
| `it_meaning`, `en_meaning`, `es_meaning`, `ja_meaning` | il significato nelle altre lingue |

Gli accenti "in più", come in *capitòne*, aiutano la voce a mettere l'accento giusto: non vanno tolti.

## Aggiungere una lingua

1. Copiare `src/locales/en-US/enLanguage.ts` nella nuova cartella e tradurlo.
2. Aggiungere la lingua in `src/i18n.ts`. La chiave è il codice a due lettere (`fr`), `ISOcode` quello completo (`fr-FR`).
3. Aggiungere il campo `fr_meaning` a tutte le voci della Smorfia e al tipo `TombolaNumber`.

## Da far rivedere

- La grafia napoletana, da un madrelingua.
- Spagnolo e giapponese, compresi i testi aggiunti nella 1.1.0.
