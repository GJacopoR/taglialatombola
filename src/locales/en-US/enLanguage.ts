import { itLanguage } from "../it-IT/itLanguage";

export const enLanguage = {
    home: {
        printButton: "Paper cards \n (to print)",
        callerButton: "Caller \n (who calls)",
        playerButton: "Player \n (who checks)",
        ongoingGameMessage: "There is a {{PLAYER_TYPE}} game currently in progress.",
        ongoingGameSubmessage: "Any unsaved cards will be lost if you end it.",
        endGameButton: "End game",
        returnGameButton: "Return to game",
        cardSelectorModal: {
            baseMessage: "How do you want to select your cards?",
            newCardsButton: "New cards",
            loadCardsButton: "Load cards",
            chooseCardsButton: "Choose numbers",
            newCardsMessage: "How many cards do you want to create?"
        }
    },
    callerView: {
        assignedPrizes: "Assigned prizes",
        autoInterval: "Seconds between numbers",
        autoMode: "Auto",
        called: "called",
        fullScreen: "Full screen",
        history: "Called numbers",
        lastNumber: "Last called number",
        callButton: "Call",
        repeatButton: "Repeat",
        previousNumbers: "Previous numbers",
        smorfiaMode: "Smorfia Mode",
        tvMode: "TV mode",
        verifyModal: {
            assignButton: "Assign {{PRIZE}}",
            assignedMessage: "{{PRIZE}} is already assigned.",
            message: "Check a card",
            noPrizeMessage: "No prize yet",
            prizeMessage: "{{PRIZE}} confirmed!",
            submessage: "Write the code of the card. It's optional: prizes can be assigned without it too.",
            wrongMessage: "Wrong code, check the digits again."
        }
    },
    constructorView: {
        addButton: "Add card",
        boxLabel: "Row {{ROW}}, column {{COLUMN}}",
        message: "Choose the numbers of card {{CARD}}",
        playButton: "Play",
        submessage: "Each row needs five numbers."
    },
    printView: {
        cardsPerSheet: "Cards per sheet",
        changeButton: "Change numbers",
        printButton: "Print",
        sheet: "Sheet {{SHEET}}",
        sheets: "Sheets",
        submessage: "In the print window you can also save a PDF."
    },
    playerView: {
        cardPrizeMessage: "Card {{CARD}}: {{PRIZE}}!",
        codeButton: "Show the code",
        codeMessage: "Code {{CODE}}",
        prizeMessage: "You got {{PRIZE}}!",
        saveButton: "Save cards",
        saveModal: {
            saveMessage: "Are you sure you want to save the current cards?",
            saveSubmessage: "Any previously saved cards will be overwritten.",
            saveButton: "Yes, save",
        },
        winnerModeMessage: "Did you really Tombola?"
    },
    commons: {
        back: "Back",
        close: "Close",
        language: "Language",
        prizes: {
            ambo: "Ambo",
            terno: "Terno",
            quaterna: "Quaterna",
            cinquina: "Cinquina",
            decina: "Decina",
            tombola: "Tombola"
        },
        no: "No",
        yes: "Yes",
        caller: "Caller",
        player: "Player",
        endGame: "End game",
        noBackButton: "No, go back",
        endGameModal: {
            endGameMessage: "Are you sure you want to end the current game?",
            endGameSubmessage: "The cards will be reset.",
            endGameButton: "Yes, end"
        }
    }
} satisfies typeof itLanguage;
