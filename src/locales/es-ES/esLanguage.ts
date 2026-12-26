import { itLanguage } from "../it-IT/itLanguage";

export const esLanguage = {
    home: {
        printButton: "Tarjetas de papel \n (para imprimir)",
        callerButton: "Cantador \n (quien canta)",
        playerButton: "Jugador \n (quien marca)",
        ongoingGameMessage: "Hay una partida de {{PLAYER_TYPE}} en curso.",
        ongoingGameSubmessage: "Si la finalizas, se perderán las tarjetas no guardadas.",
        endGameButton: "Finalizar partida",
        returnGameButton: "Volver a la partida",
        cardSelectorModal: {
            baseMessage: "¿Cómo quieres seleccionar tus tarjetas?",
            newCardsButton: "Tarjetas nuevas",
            loadCardsButton: "Cargar tarjetas",
            chooseCardsButton: "Elegir números",
            newCardsMessage: "¿Cuántas tarjetas quieres crear?"
        }
    },
    callerView: {
        assignedPrizes: "Premios asignados",
        autoInterval: "Segundos entre números",
        autoMode: "Auto",
        called: "sacado",
        fullScreen: "Pantalla completa",
        history: "Números sacados",
        lastNumber: "Último número sacado",
        callButton: "Sacar",
        repeatButton: "Repetir",
        previousNumbers: "Números anteriores",
        smorfiaMode: "Modo Smorfia",
        tvMode: "Modo TV",
        verifyModal: {
            assignButton: "Asignar {{PRIZE}}",
            assignedMessage: "{{PRIZE}}: ya asignado.",
            message: "Comprobar una tarjeta",
            noPrizeMessage: "Ningún premio por ahora",
            prizeMessage: "¡{{PRIZE}}: correcto!",
            submessage: "Escribe el código de la tarjeta. Es opcional: los premios también se pueden asignar sin él.",
            wrongMessage: "Código no válido, revisa las cifras."
        }
    },
    constructorView: {
        addButton: "Añadir tarjeta",
        boxLabel: "Fila {{ROW}}, columna {{COLUMN}}",
        message: "Elige los números de la tarjeta {{CARD}}",
        playButton: "Jugar",
        submessage: "Cada fila necesita cinco números."
    },
    printView: {
        cardsPerSheet: "Tarjetas por hoja",
        changeButton: "Cambiar números",
        printButton: "Imprimir",
        sheet: "Hoja {{SHEET}}",
        sheets: "Hojas",
        submessage: "En la ventana de impresión también puedes guardar un PDF."
    },
    playerView: {
        cardPrizeMessage: "Tarjeta {{CARD}}: ¡{{PRIZE}}!",
        codeButton: "Mostrar el código",
        codeMessage: "Código {{CODE}}",
        prizeMessage: "¡Has hecho {{PRIZE}}!",
        saveButton: "Guardar tarjetas",
        saveModal: {
            saveMessage: "¿Estás seguro de que quieres guardar las tarjetas actuales?",
            saveSubmessage: "Se sobrescribirán las tarjetas guardadas anteriormente.",
            saveButton: "Sí, guardar",
        },
        winnerModeMessage: "¿De verdad hay Tombola?"
    },
    commons: {
        back: "Volver",
        close: "Cerrar",
        language: "Idioma",
        prizes: {
            ambo: "Ambo",
            terno: "Terno",
            quaterna: "Cuaterna",
            cinquina: "Quintina",
            decina: "Decena",
            tombola: "Tombola"
        },
        no: "No",
        yes: "Sí",
        caller: "Cantador",
        player: "Jugador",
        endGame: "Fin de la partida",
        noBackButton: "No, volver",
        endGameModal: {
            endGameMessage: "¿Estás seguro de que quieres finalizar la partida actual?",
            endGameSubmessage: "Las tarjetas se reiniciarán.",
            endGameButton: "Sí, finalizar"
        }
    }
} satisfies typeof itLanguage;
