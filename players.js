const playerNames = {

    "1": "!14",
    "A": "愛戦",
    "B": "バナナさん",
    "M": "未設定",
    "N": "ナガタニエン",
    "H": "めろん",
    "Y": "みっしぃ",
    "U": "うみにゅーむ",
    "Z": "たそ",
    "C": "暇人",
    "T": "ta-kun",
    "S": "なのちゃん(バナナさんの姉)",
    "P": "プチ",
    "K": "星"

};


// プレイヤーの識別コードを名前に変換

function getPlayerName(code) {

    return Object.hasOwn(playerNames, code)
        ? playerNames[code]
        : code;

}