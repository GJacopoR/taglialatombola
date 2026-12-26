# Taglialatombola

La tombola con la Smorfia napoletana, da giocare tutti nella stessa stanza: un dispositivo chiama i numeri, gli altri spuntano le cartelle.

- **Tenitore** (chi chiama): estrae i numeri a mano o in automatico, li legge ad alta voce con la Smorfia, tiene il tabellone e segna i premi assegnati. Se vuole, controlla una vincita dal codice della cartella.
- **TV**: il tabellone a tutto schermo per chi guarda da lontano, si comanda anche col telecomando.
- **Giocatore** (chi spunta): crea da una a sei cartelle, oppure ne ricopia di sue, e vede subito quando fa ambo, terno, quaterna, cinquina, decina o tombola.
- **Cartelle di carta**: fogli A4 da stampare o salvare in PDF.

Funziona senza connessione dopo la prima apertura, si installa come app ed è in italiano, inglese, spagnolo e giapponese. I dispositivi non comunicano tra loro e nessun dato lascia il dispositivo.

## Avvio

Serve Node.js 22 o successivo.

```bash
npm install
npm run dev
```

L'app risponde su <http://localhost:5173/taglialatombola/>.

| Comando | Cosa fa |
| --- | --- |
| `npm run dev` | avvia l'app in sviluppo |
| `npm run lint` | controlla lo stile del codice |
| `npm test` | esegue i test sulle regole del gioco e sui salvataggi |
| `npm run build` | controlla i tipi e crea la versione da pubblicare in `dist` |
| `npm run preview` | mostra in locale la versione creata |
| `npm run deploy` | crea la versione e la pubblica su GitHub Pages |

## Documentazione

- [Regole di gioco](docs/regole-di-gioco.md)
- [Guida per chi gioca](docs/guida-utente.md)
- [Architettura](docs/architettura.md)
- [Decisioni tecniche](docs/adr)
- [Rilascio](docs/rilascio.md)
- [Traduzioni e Smorfia](docs/traduzioni.md)
- [Diritti su immagini, font e librerie](docs/diritti-risorse.md)
- [Privacy](docs/privacy.md)
- [Novità](CHANGELOG.md)

## Licenza

Tutti i diritti riservati, vedi [LICENSE](LICENSE).
