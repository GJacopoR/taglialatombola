# Rilascio

1. Aggiornare `version` in `package.json` e [CHANGELOG.md](../CHANGELOG.md).
2. Verificare che su GitHub lint, test e build siano verdi.
3. Provare la versione con `npm run build` e `npm run preview`.
4. Unire in `main` e creare l'etichetta: `git tag v1.2.0` e `git push origin v1.2.0`.
5. Pubblicare con `npm run deploy`: finisce nel ramo `gh-pages`.
6. Aprire il sito, poi riaprirlo senza rete.

La prima volta, in *Settings > Pages* della repository va scelto il ramo `gh-pages`.

## Controlli a mano

- Partita da tenitore: chiamata, ripeti, automatica, ricarica a metà partita.
- Partita da giocatore con sei cartelle, fino alla tombola.
- Modalità TV su una televisione vera, col telecomando.
- Stampa di un foglio da sei e di uno da tre cartelle.
- Voce su un iPhone e su un Android veri.
- Navigazione da tastiera e con un lettore di schermo.

## Prima di vendere

- [ ] Origine confermata per tutte le immagini in [diritti-risorse.md](diritti-risorse.md)
- [ ] Privacy verificata e con i contatti del titolare
- [ ] Termini d'uso, se ci sono acquisti
- [ ] Classificazione per età: la Smorfia contiene voci volgari
- [ ] Parere legale prima di proporre l'app ad associazioni che mettono in palio premi (D.P.R. 430/2001)
