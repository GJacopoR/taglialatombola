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
| Decina, o doppia cinquina | 10: due righe complete della stessa cartella, una subito sotto l'altra |
| Tombola | tutti i 15 della cartella |

Per la decina valgono la prima riga con la seconda, o la seconda con la terza. Prima e terza da sole restano cinquina.

Il giocatore vede il premio migliore tra le sue cartelle. L'app non sa se quel premio è già stato vinto da altri: lo segna il tenitore.

Codice: `src/assets/prizes.ts`.

## Codice cartella

- È facoltativo: i premi si possono sempre assegnare senza.
- Ha sette cifre, per esempio `48213-44`: cinque per la striscia, una per la cartella nella striscia (da 1 a 6) e una di controllo, che scopre gli errori di battitura.
- La verifica confronta la cartella con i numeri **usciti**, non con quelli spuntati dal giocatore, e mostra il premio più alto valido in quel momento.
- Le cartelle ricopiate a mano non hanno codice.

Codice: `src/assets/card-codes.ts`.

## Scelte volute

- Un clic spunta il numero, un doppio clic lo toglie. Da tastiera basta lo stesso tasto.
- Dopo la tombola il gioco continua: al numero successivo la domanda "Hai davvero fatto tombola?" ricompare.
- "Ripeti" legge sempre anche la Smorfia, pure quando la Smorfia mode è spenta.
- La Smorfia resta quella tradizionale, comprese le voci colorite.
