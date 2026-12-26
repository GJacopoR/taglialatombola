export const itLanguage = {
    home: {
        printButton: "Cartelle di carta \n (da stampare)",
        callerButton: "Tenitore \n (chi chiama)",
        playerButton: "Giocatore \n (chi spunta)",
        ongoingGameMessage: "C'è una partita {{PLAYER_TYPE}} attualmente in corso.",
        ongoingGameSubmessage: "Terminandola, eventuali cartelle non salvate andranno perse.",
        endGameButton: "Termina partita",
        returnGameButton: "Vai alla partita",
        cardSelectorModal: {
            baseMessage: "Come selezionare le cartelle?",
            newCardsButton: "Nuove cartelle",
            loadCardsButton: "Carica cartelle",
            chooseCardsButton: "Scegli numeri",
            newCardsMessage: "Quante cartelle vuoi creare?"
        }
    },
    callerView: {
        assignedPrizes: "Premi assegnati",
        autoInterval: "Secondi tra un numero e l'altro",
        autoMode: "Auto",
        called: "estratto",
        fullScreen: "Schermo intero",
        history: "Numeri estratti",
        lastNumber: "Ultimo numero estratto",
        callButton: "Chiama",
        repeatButton: "Ripeti",
        previousNumbers: "Numeri precedenti",
        smorfiaMode: "Smorfia mode",
        tvMode: "Modalità TV",
        verifyModal: {
            assignButton: "Assegna {{PRIZE}}",
            assignedMessage: "Premio già assegnato: {{PRIZE}}.",
            message: "Verifica una cartella",
            noPrizeMessage: "Nessun premio, per ora",
            prizeMessage: "Confermato: {{PRIZE}}!",
            submessage: "Scrivi il codice della cartella. È facoltativo: i premi si possono assegnare anche senza.",
            wrongMessage: "Codice non valido, ricontrolla le cifre."
        }
    },
    constructorView: {
        addButton: "Aggiungi cartella",
        boxLabel: "Riga {{ROW}}, colonna {{COLUMN}}",
        message: "Scegli i numeri della cartella {{CARD}}",
        playButton: "Gioca",
        submessage: "Servono cinque numeri per ogni riga."
    },
    printView: {
        cardsPerSheet: "Cartelle per foglio",
        changeButton: "Cambia numeri",
        printButton: "Stampa",
        sheet: "Foglio {{SHEET}}",
        sheets: "Fogli",
        submessage: "Nella finestra di stampa puoi anche salvare in PDF."
    },
    playerView: {
        cardPrizeMessage: "Cartella {{CARD}}: {{PRIZE}}!",
        codeButton: "Mostra il codice",
        codeMessage: "Codice {{CODE}}",
        prizeMessage: "Hai fatto {{PRIZE}}!",
        saveButton: "Salva cartelle",
        saveModal: {
            saveMessage: "Sei sicuro di voler salvare le cartelle attuali?",
            saveSubmessage: "Eventuali cartelle già salvate verranno sovrascritte",
            saveButton: "Sì, salva",
        },
        winnerModeMessage: 'Hai davvero fatto tombola?'
    },
    commons: {
        back: "Indietro",
        close: "Chiudi",
        language: "Lingua",
        prizes: {
            ambo: "Ambo",
            terno: "Terno",
            quaterna: "Quaterna",
            cinquina: "Cinquina",
            decina: "Decina",
            tombola: "Tombola"
        },
        no: 'No',
        yes: 'Sì',
        caller: "Tenitore",
        player: "Giocatore",
        endGame: "Fine partita",
        noBackButton: "No, indietro",
        endGameModal: {
            endGameMessage: "Sei sicuro di voler concludere la partita corrente?",
            endGameSubmessage: "Le cartelle verranno resettate.",
            endGameButton: "Sì, concludi"
        }
    }
};
