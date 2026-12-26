# Regole di gioco

Queste regole sono la base dei test: se ne cambia una, va cambiato anche il test corrispondente.

## Cartella

- Tre righe e nove colonne, con quindici numeri: cinque per riga.
- Prima colonna da 1 a 9, seconda da 10 a 19 e così via, ultima da 80 a 90.
- Ogni colonna ha da uno a tre numeri, in ordine crescente dall'alto in basso.
- Le cartelle create insieme non hanno numeri in comune. Sei cartelle usano tutti i novanta numeri.

Le cartelle ricopiate a mano devono avere cinque numeri per riga, ognuno nella sua colonna. L'ordine nella colonna e i numeri ripetuti tra cartelle diverse sono liberi, perché esistono cartelle fatte in casa.

Codice: `src/assets/card-generator.ts`.

## Estrazione

- Ogni chiamata estrae un numero non ancora uscito, tutti con la stessa probabilità.
- Dopo il novantesimo numero non si può più chiamare.

Codice: `src/slice/caller-slice.ts`.

## Premi

| Premio | Numeri spuntati |
| --- | --- |
| Ambo | 2 sulla stessa riga |
| Terno | 3 sulla stessa riga |
| Quaterna | 4 sulla stessa riga |
| Cinquina | 5 sulla stessa riga |
| Tombola | tutti i 15 della cartella |

Il giocatore vede il premio migliore tra le sue cartelle. L'app non sa se quel premio è già stato vinto da altri: lo segna il tenitore.

Codice: `src/assets/prizes.ts`.

## Scelte volute

- Un clic spunta il numero, un doppio clic lo toglie. Da tastiera basta lo stesso tasto.
- Dopo la tombola il gioco continua: al numero successivo la domanda "Hai davvero fatto tombola?" ricompare.
- "Ripeti" legge sempre anche la Smorfia, pure quando la Smorfia mode è spenta.
- La Smorfia resta quella tradizionale, comprese le voci colorite.
