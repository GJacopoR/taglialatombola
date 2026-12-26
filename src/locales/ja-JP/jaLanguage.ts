import { itLanguage } from "../it-IT/itLanguage";

export const jaLanguage = {
    home: {
        printButton: "紙のカード \n (印刷用)",
        callerButton: "呼び出し役 \n (読み上げる人)",
        playerButton: "プレイヤー \n (印をつける人)",
        ongoingGameMessage: "現在、{{PLAYER_TYPE}} ゲームが進行中です。",
        ongoingGameSubmessage: "終了すると、保存されていないカードはすべて失われます。",
        endGameButton: "ゲームを終了する",
        returnGameButton: "ゲームに戻る",
        cardSelectorModal: {
            baseMessage: "カードをどのように選択しますか？",
            newCardsButton: "新しいカード",
            loadCardsButton: "カードを読み込む",
            chooseCardsButton: "番号を選択",
            newCardsMessage: "作成するカードの数は？"
        }
    },
    callerView: {
        assignedPrizes: "獲得済みの賞",
        autoInterval: "番号の間隔（秒）",
        autoMode: "自動",
        called: "呼ばれました",
        fullScreen: "全画面",
        history: "呼ばれた番号",
        lastNumber: "最後に呼ばれた番号",
        callButton: "読み上げる",
        repeatButton: "繰り返す",
        previousNumbers: "前の番号",
        smorfiaMode: "スモルフィアモード",
        tvMode: "テレビモード",
        verifyModal: {
            assignButton: "{{PRIZE}}を割り当てる",
            assignedMessage: "{{PRIZE}}は割り当て済みです。",
            message: "カードを確認",
            noPrizeMessage: "まだ賞はありません",
            prizeMessage: "{{PRIZE}}、確認しました！",
            submessage: "カードのコードを入力してください。任意です。コードがなくても賞を割り当てられます。",
            wrongMessage: "コードが正しくありません。数字を確認してください。"
        }
    },
    constructorView: {
        addButton: "カードを追加",
        boxLabel: "{{ROW}}行{{COLUMN}}列",
        message: "カード{{CARD}}の番号を選んでください",
        playButton: "プレイ",
        submessage: "各行に5つの番号が必要です。"
    },
    printView: {
        cardsPerSheet: "1枚あたりのカード",
        changeButton: "番号を変える",
        printButton: "印刷",
        sheet: "{{SHEET}}枚目",
        sheets: "枚数",
        submessage: "印刷画面からPDFとして保存することもできます。"
    },
    playerView: {
        cardPrizeMessage: "カード{{CARD}}：{{PRIZE}}！",
        codeButton: "コードを表示",
        codeMessage: "コード {{CODE}}",
        prizeMessage: "{{PRIZE}}です！",
        saveButton: "カードを保存",
        saveModal: {
            saveMessage: "現在のカードを保存しますか？",
            saveSubmessage: "以前に保存されたカードは上書きされます。",
            saveButton: "はい、保存する",
        },
        winnerModeMessage: "本当にトンボラですか？"
    },
    commons: {
        back: "戻る",
        close: "閉じる",
        language: "言語",
        prizes: {
            ambo: "アンボ",
            terno: "テルノ",
            quaterna: "クアテルナ",
            cinquina: "チンクイナ",
            decina: "デチーナ",
            tombola: "トンボラ"
        },
        no: "いいえ",
        yes: "はい",
        caller: "呼び出し役",
        player: "プレイヤー",
        endGame: "ゲーム終了",
        noBackButton: "いいえ、戻る",
        endGameModal: {
            endGameMessage: "現在のゲームを終了しますか？",
            endGameSubmessage: "カードはリセットされます。",
            endGameButton: "はい、終了する"
        }
    }
} satisfies typeof itLanguage;
