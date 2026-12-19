const descriptions = {

    1: {
        date: "2023-09-15",
        questions: 18,
        players: ["H","B","P","M","Z"],
        winner: ["H"],
        accuracy: 39.44,
        note: "2023年9月15日、初のQuizが開催された。\n参加者はめろん、バナナさん、プチ、未設定、たそ。"
    },

    2: {
        date: "2023-10-14",
        questions: 15,
        players: ["N","H","Z","M","B","P"],
        winner: ["N"],
        accuracy: 34.44,
        note:"ナガタニエンがQuizに初参加。"
    },

    3: {
        date: "2023-10-18",
        questions: 16,
        players: ["P","H","B","Z","M"],
        winner: ["P"],
        accuracy: 43.12
    },

    4: {
        date: "2023-11-09",
        questions: 23,
        players: ["P","B","Z","H","M"],
        winner: ["P"],
        accuracy: 41.3
    },

    5: {
        date: "2023-12-11",
        questions: 16,
        players: ["P","M","B","H"],
        winner: ["P"],
        accuracy: 40.62
    },

    6: {
        date: "2024-02-05",
        questions: 14,
        players: ["M","P","B","H"],
        winner: ["M"],
        accuracy: 36.61
    },

    7: {
        date: "2024-02-14",
        questions: 15,
        players: ["P","B","N"],
        winner: ["P"],
        accuracy: 38.89
    },

    8: {
        date: "2024-02-18",
        questions: 18,
        players: ["M","N","P","H"],
        winner: ["M"],
        accuracy: 41.67
    },

    9: {
        date: "2024-02-20",
        questions: 14,
        players: ["P","H","B"],
        winner: ["P"],
        accuracy: 44.05
    },

    10: {
        date: "2024-02-20",
        questions: 20,
        players: ["H","P","M","B"],
        winner: ["H"],
        accuracy: 53.75,
        note:"10回目の区切りとして、過去のQuizから2問ずつ、新問を2問加えた合計20問が出題された。"
    },

    11: {
        date: "2024-03-04",
        questions: 20,
        players: ["B","P","H","M","N"],
        winner: ["B","P"],
        accuracy: 40.0
    },

    12: {
        date: "2024-03-13",
        questions: 14,
        players: ["P","B","M","N"],
        winner: ["P"],
        accuracy: 39.29
    },

    13: {
        date: "2024-03-15",
        questions: 18,
        players: ["P","M","B","H","N"],
        winner: ["P"],
        accuracy: 36.67
    },

    14: {
        date: "2024-03-17",
        questions: 23,
        players: ["P","B","H","N","M"],
        winner: ["P"],
        accuracy: 28.26
    },

    15: {
        date: "2024-03-22",
        questions: 16,
        players: ["P","B","H","N"],
        winner: ["P"],
        accuracy: 29.69
    },

    16: {
        date: "2024-03-23",
        questions: 17,
        players: ["P","N","M","H"],
        winner: ["P"],
        accuracy: 33.09
    },

    17: {
        date: "2024-03-24",
        questions: 14,
        players: ["H","M","P","N"],
        winner: ["H"],
        accuracy: 26.79
    },

    18: {
        date: "2024-03-27",
        questions: 15,
        players: ["M","B","P","N"],
        winner: ["M","B"],
        accuracy: 27.5
    },

    19: {
        date: "2024-03-28",
        questions: 25,
        players: ["M","H","B","N"],
        winner: ["M"],
        accuracy: 32.5
    },

    20: {
        date: "2024-03-29",
        questions: 20,
        players: ["M","B","H"],
        winner: ["M"],
        accuracy: 49.17,
        note:"Quiz10と同じく、過去問集となった。"
    },

    21: {
        date: "2024-03-29",
        questions: 16,
        players: ["H","B","P","N"],
        winner: ["H"],
        accuracy: 46.09
    },

    22: {
        date: "2024-03-31",
        questions: 15,
        players: ["B","P","M","H","N"],
        winner: ["B"],
        accuracy: 59.33
    },

    23: {
        date: "2024-04-03",
        questions: 13,
        players: ["P","B"],
        winner: ["P"],
        accuracy: 61.54
    },

    24: {
        date: "2024-04-03",
        questions: 19,
        players: ["P","B","H","M"],
        winner: ["P"],
        accuracy: 55.26
    },

    25: {
        date: "2024-04-04",
        questions: 17,
        players: ["B","M","H","N"],
        winner: ["B"],
        accuracy: 47.06
    },

    26: {
        date: "2024-04-06",
        questions: 21,
        players: ["H","B","P","N"],
        winner: ["H"],
        accuracy: 33.33
    },

    27: {
        date: "2024-04-12",
        questions: 17,
        players: ["H","N","C","M","B"],
        winner: ["H"],
        accuracy: 54.12,
        note:"暇人がQuizに初参加。"
    },

    28: {
        date: "2024-04-13",
        questions: 17,
        players: ["B","H","P","M","A"],
        winner: ["B","H"],
        accuracy: 30.0,
        note:"愛戦がQuizに初参加。"
    },

    29: {
        date: "2024-04-13",
        questions: 22,
        players: ["P","B","M","A","H"],
        winner: ["P","B"],
        accuracy: 47.27
    },

    30: {
        date: "2024-04-14",
        questions: 20,
        players: ["B","P","A","M","H","C","N"],
        winner: ["B"],
        accuracy: 46.07,
        note:"Quiz30もまた、過去問集となった。"
    },

    31: {
        date: "2024-04-14",
        questions: 16,
        players: ["B","P","A","M","H"],
        winner: ["B"],
        accuracy: 42.5
    },

    32: {
        date: "2024-04-16",
        questions: 17,
        players: ["B","P","C","H"],
        winner: ["B","P"],
        accuracy: 45.59
    },

    33: {
        date: "2024-04-19",
        questions: 16,
        players: ["M","P","A","B","H"],
        winner: ["M"],
        accuracy: 50.0
    },

    34: {
        date: "2024-04-20",
        questions: 16,
        players: ["P","B","A","M"],
        winner: ["P","B"],
        accuracy: 42.97
    },

    35: {
        date: "2024-04-23",
        questions: 18,
        players: ["P","N","M"],
        winner: ["P"],
        accuracy: 53.7
    },

    36: {
        date: "2024-04-27",
        questions: 14,
        players: ["P","B","A","H","N","M"],
        winner: ["P"],
        accuracy: 44.05
    },

    37: {
        date: "2024-05-08",
        questions: 15,
        players: ["B","A","H"],
        winner: ["B"],
        accuracy: 35.56
    },

    38: {
        date: "2024-05-17",
        questions: 17,
        players: ["P","N","M","A"],
        winner: ["P","N"],
        accuracy: 32.35
    },

    39: {
        date: "2024-05-27",
        questions: 16,
        players: ["B","A","H","N"],
        winner: ["B"],
        accuracy: 47.66
    },

    40: {
        date: "2024-05-29",
        questions: 21,
        players: ["A","B","M","H","T"],
        winner: ["A"],
        accuracy: 34.29,
        note:"Quiz史上初の趣味クイズが開催された。\n全21問のうち、趣味クイズは12問程度だった。"
    },

    41: {
        date: "2024-06-05",
        questions: 12,
        players: ["M","N","B"],
        winner: ["M"],
        accuracy: 33.33
    },

    42: {
        date: "2024-06-09",
        questions: 18,
        players: ["P","H","B","M","N"],
        winner: ["P"],
        accuracy: 39.44
    },

    43: {
        date: "2024-06-10",
        questions: 16,
        players: ["P","M","A","B","T","H","N","U"],
        winner: ["P"],
        accuracy: 39.45
    },

    44: {
        date: "2024-06-14",
        questions: 12,
        players: ["A","T","H","P","B","M","N"],
        winner: ["A"],
        accuracy: 33.33
    },

    45: {
        date: "2024-06-22",
        questions: 15,
        players: ["A","B","M","H","N","U"],
        winner: ["A"],
        accuracy: 26.11
    },

    46: {
        date: "2024-06-23",
        questions: 13,
        players: ["A","M","U","N"],
        winner: ["A"],
        accuracy: 43.27
    },

    47: {
        date: "2024-06-24",
        questions: 12,
        players: ["A","B","M","N"],
        winner: ["A"],
        accuracy: 41.67
    },

    48: {
        date: "2024-06-27",
        questions: 14,
        players: ["A","H","B","M"],
        winner: ["B"],
        accuracy: 37.5
    },

    49: {
        date: "2024-06-27",
        questions: 15,
        players: ["M","B","A","C","N","H"],
        winner: ["M"],
        accuracy: 26.67
    },

    50: {
        date: "2024-06-27",
        questions: 41,
        players: ["A","H","B","N","C","M","U"],
        winner: ["A"],
        accuracy: 28.4,
        note:"ノーマルクイズ、英単語、趣味クイズなど様々なクイズが出題された。"
    },

    51: {
        date: "2024-06-30",
        questions: 12,
        players: ["B","M","N","P","U"],
        winner: ["B"],
        accuracy: 32.5
    },

    52: {
        date: "2024-07-02",
        questions: 20,
        players: ["B","M","A"],
        winner: ["B","M"],
        accuracy: 37.5
    },

    53: {
        date: "2024-07-03",
        questions: 15,
        players: ["A","B","M","N","P"],
        winner: ["A"],
        accuracy: 32.0
    },

    54: {
        date: "2024-07-04",
        questions: 16,
        players: ["H","B","M","P"],
        winner: ["H"],
        accuracy: 40.62
    },

    55: {
        date: "2024-07-06",
        questions: 17,
        players: ["B","A","M","N","P"],
        winner: ["B"],
        accuracy: 47.65
    },

    56: {
        date: "2024-07-08",
        questions: 15,
        players: ["B","H","P","M"],
        winner: ["B"],
        accuracy: 37.5
    },

    57: {
        date: "2024-07-11",
        questions: 14,
        players: ["B","N","Y"],
        winner: ["B","N"],
        accuracy: 38.1,
        note:"みっしいがQuizに初参加。"
    },

    58: {
        date: "2024-07-13",
        questions: 10,
        players: ["M","B","N"],
        winner: ["M","B","N"],
        accuracy: 60.0
    },

    59: {
        date: "2024-07-14",
        questions: 30,
        players: ["P","B","M"],
        winner: ["P"],
        accuracy: 53.89
    },

    60: {
        date: "2024-07-14",
        questions: 50,
        players: ["A","P","C","M","H","T","B","U"],
        winner: ["A"],
        accuracy: 30.63,
        note:"カタカナ語、趣味クイズ、過去問の詰め合わせクイズとなった。"
    },

    61: {
        date: "2024-07-18",
        questions: 12,
        players: ["B","P","M","N","C"],
        winner: ["B"],
        accuracy: 33.33
    },

    62: {
        date: "2024-07-18",
        questions: 15,
        players: ["A","P","B","H"],
        winner: ["A"],
        accuracy: 22.5
    },

    63: {
        date: "2024-07-19",
        questions: 17,
        players: ["A","N","M","B","H"],
        winner: ["A","N"],
        accuracy: 47.06
    },

    64: {
        date: "2024-07-22",
        questions: 12,
        players: ["P","A","M","B","N"],
        winner: ["P","A"],
        accuracy: 35.0
    },

    65: {
        date: "2024-07-25",
        questions: 14,
        players: ["B","M","A","P","H"],
        winner: ["B"],
        accuracy: 27.14
    },

    66: {
        date: "2024-07-25",
        questions: 21,
        players: ["A","B","H","C","U","M"],
        winner: ["A"],
        accuracy: 34.52
    },

    67: {
        date: "2024-07-27",
        questions: 16,
        players: ["A","P","M","H","B","S"],
        winner: ["A"],
        accuracy: 48.44
    },

    68: {
        date: "2024-07-28",
        questions: 20,
        players: ["B","M","C"],
        winner: ["B","M"],
        accuracy: 50.0
    },

    69: {
        date: "2024-07-30",
        questions: 11,
        players: ["P","N"],
        winner: ["P","N"],
        accuracy: 45.45
    },

    70: {
        date: "2024-08-03",
        questions: 15,
        players: ["M","H","A","B"],
        winner: ["M","H"],
        accuracy: 43.33
    },

    71: {
        date: "2024-08-07",
        questions: 18,
        players: ["P","A","N","U"],
        winner: ["P","A"],
        accuracy: 40.97
    },

    72: {
        date: "2024-08-11",
        questions: 20,
        players: ["P","M","N","H","B","1"],
        winner: ["P"],
        accuracy: 31.67
    },

    73: {
        date: "2024-08-13",
        questions: 15,
        players: ["M","A","H","B","P","T"],
        winner: ["M"],
        accuracy: 28.33
    },

    74: {
        date: "2024-08-14",
        questions: 13,
        players: ["P","A","B","N","C"],
        winner: ["P"],
        accuracy: 39.23
    },

    75: {
        date: "2024-08-15",
        questions: 22,
        players: ["P","B","C","N","M","1"],
        winner: ["P","B"],
        accuracy: 33.33
    },

    76: {
        date: "2024-08-18",
        questions: 22,
        players: ["P","H","B","U","N","C"],
        winner: ["P"],
        accuracy: 24.62
    },

    77: {
        date: "2024-08-19",
        questions: 30,
        players: ["B","A","C","P","H","M"],
        winner: ["B"],
        accuracy: 41.11
    },

    78: {
        date: "2024-08-20",
        questions: 50,
        players: ["A","B","P","N","M","H","U"],
        winner: ["A"],
        accuracy: 36.14
    },

    79: {
        date: "2024-08-22",
        questions: 21,
        players: ["A","N","B","P","M","H","U"],
        winner: ["A"],
        accuracy: 23.81
    },

    80: {
        date: "2024-09-03",
        questions: 100,
        players: ["A","P","B","M","H","U"],
        winner: ["A"],
        accuracy: 34.17,
        note:"100問という大規模な問題数となった。\n趣味クイズのほか、歌詞クイズなども追加された。"
    },

    81: {
        date: "2024-09-06",
        questions: 15,
        players: ["A","H","U","N","P"],
        winner: ["A"],
        accuracy: 44.67
    },

    82: {
        date: "2024-09-07",
        questions: 23,
        players: ["P","N","U"],
        winner: ["P"],
        accuracy: 20.29
    },

    83: {
        date: "2024-09-09",
        questions: 20,
        players: ["A","P","B","H","N"],
        winner: ["A"],
        accuracy: 45.0
    },

    84: {
        date: "2024-09-10",
        questions: 26,
        players: ["P","B","N","A","U","H"],
        winner: ["P"],
        accuracy: 45.51
    },

    85: {
        date: "2024-09-13",
        questions: 30,
        players: ["A","P","N","B","M","Y"],
        winner: ["A"],
        accuracy: 42.78
    },

    86: {
        date: "2024-09-15",
        questions: 22,
        players: ["A","P","N","B","Y"],
        winner: ["A"],
        accuracy: 29.09
    },

    87: {
        date: "2024-09-17",
        questions: 18,
        players: ["A","P","B","N","M"],
        winner: ["A"],
        accuracy: 63.33
    },

    88: {
        date: "2024-09-18",
        questions: 24,
        players: ["P","H","N"],
        winner: ["P"],
        accuracy: 31.94
    },

    89: {
        date: "2024-09-20",
        questions: 14,
        players: ["A","P","B","H","M","N"],
        winner: ["A"],
        accuracy: 39.88
    },

    90: {
        date: "2024-09-22",
        questions: 60,
        players: ["A","P","B","M","N"],
        winner: ["A"],
        accuracy: 63.0,
        note:"Quizの過去問を正答率別にまとめたQuizを出題した。"
    },

    91: {
        date: "2024-09-23",
        questions: 16,
        players: ["A","N","M","B","H"],
        winner: ["A"],
        accuracy: 38.75
    },

    92: {
        date: "2024-09-26",
        questions: 23,
        players: ["A","P","N","U","C"],
        winner: ["A"],
        accuracy: 39.13
    },

    93: {
        date: "2024-09-28",
        questions: 20,
        players: ["P","B","A","M","N"],
        winner: ["P"],
        accuracy: 43.5
    },

    94: {
        date: "2024-10-01",
        questions: 23,
        players: ["P","B","A","N"],
        winner: ["B","A"],
        accuracy: 62.5
    },

    95: {
        date: "2024-10-02",
        questions: 20,
        players: ["P","B","N","M","H"],
        winner: ["P"],
        accuracy: 34.5
    },

    96: {
        date: "2024-10-06",
        questions: 17,
        players: ["P","H","M","N","U"],
        winner: ["P","H"],
        accuracy: 50.59
    },

    97: {
        date: "2024-10-08",
        questions: 16,
        players: ["A","P","N"],
        winner: ["A"],
        accuracy: 51.04
    },

    98: {
        date: "2024-10-09",
        questions: 20,
        players: ["A","P","N","B","Y","H","U"],
        winner: ["A"],
        accuracy: 62.14
    },

    99: {
        date: "2024-10-10",
        questions: 17,
        players: ["B","A","P","N"],
        winner: ["B"],
        accuracy: 53.68,
        note:"コラム穴埋めクイズが実施された。経緯は覚えていない。"
    },

    100: {
        date: "2024-10-27",
        questions: 100,
        players: ["A","P","N","B","U","C"],
        winner: ["A"],
        accuracy: 27.83,
        note:"100回の区切りとして、100問の大規模なクイズを出題した。\n趣味クイズやUNDERTALEなど様々なクイズが出題範囲となった。\n実施途中、回線に不具合が生じ、危うく1問目からの実施となるところだった。"
    },

    101: {
        date: "2024-11-01",
        questions: 21,
        players: ["A","B","N","M"],
        winner: ["A"],
        accuracy: 41.07
    },

    102: {
        date: "2024-11-03",
        questions: 23,
        players: ["A","B","N","M","U"],
        winner: ["A"],
        accuracy: 38.7
    },

    103: {
        date: "2024-11-09",
        questions: 24,
        players: ["A","N","U"],
        winner: ["A"],
        accuracy: 45.14
    },

    104: {
        date: "2024-11-12",
        questions: 20,
        players: ["N","A","B","H"],
        winner: ["N"],
        accuracy: 82.5,
        note:"スマブラのキャラをあだ名から当てるクイズが出題された。\nQuizの中でも屈指の正答率の高さを誇り、この記録はQuiz176の実施まで破られることはなかった。"
    },

    105: {
        date: "2024-11-16",
        questions: 14,
        players: ["A","B","M","N"],
        winner: ["A"],
        accuracy: 65.18
    },

    106: {
        date: "2024-11-21",
        questions: 20,
        players: ["A","B","M","N"],
        winner: ["A"],
        accuracy: 40.0
    },

    107: {
        date: "2024-11-29",
        questions: 18,
        players: ["A","B","N","M","P"],
        winner: ["A"],
        accuracy: 27.78
    },

    108: {
        date: "2024-12-23",
        questions: 15,
        players: ["B","M","A","P"],
        winner: ["B","M","A"],
        accuracy: 38.33
    },

    109: {
        date: "2024-12-27",
        questions: 19,
        players: ["A","P","B","U","M","H"],
        winner: ["A"],
        accuracy: 38.16
    },

    110: {
        date: "2025-01-01",
        questions: 18,
        players: ["H","B","M","U","N"],
        winner: ["H"],
        accuracy: 37.78
    },

    111: {
        date: "2025-01-04",
        questions: 15,
        players: ["A","B","H","U"],
        winner: ["A"],
        accuracy: 20.83
    },

    112: {
        date: "2025-01-06",
        questions: 17,
        players: ["A","B","U","H","C","K"],
        winner: ["A"],
        accuracy: 48.53
    },

    113: {
        date: "2025-01-28",
        questions: 13,
        players: ["N","A","B","P","M","U"],
        winner: ["N","A"],
        accuracy: 53.85
    },

    114: {
        date: "2025-02-17",
        questions: 16,
        players: ["A","B","H","N","M"],
        winner: ["A"],
        accuracy: 36.88
    },

    115: {
        date: "2025-03-14",
        questions: 22,
        players: ["B","H","M","U"],
        winner: ["B","H"],
        accuracy: 40.91
    },

    116: {
        date: "2025-03-17",
        questions: 13,
        players: ["A","B","M","N"],
        winner: ["A"],
        accuracy: 46.15
    },

    117: {
        date: "2025-05-31",
        questions: 17,
        players: ["B","M","P","1","H"],
        winner: ["B","M"],
        accuracy: 30.0
    },

    118: {
        date: "2025-06-03",
        questions: 20,
        players: ["N","M"],
        winner: ["N"],
        accuracy: 40.0
    },

    119: {
        date: "2025-06-13",
        questions: 30,
        players: ["N","B","M","1"],
        winner: ["N"],
        accuracy: 17.92,
        note:"グラネインのツイートを穴埋め問題として出題。\n正答率は非常に低く、誰もグラネインを見ていないことが露呈した。"
    },

    120: {
        date: "2025-06-17",
        questions: 12,
        players: ["M","B"],
        winner: ["M","B"],
        accuracy: 25.0
    },

    121: {
        date: "2025-06-20",
        questions: 20,
        players: ["N","1","M","H","B"],
        winner: ["N"],
        accuracy: 26.0
    },

    122: {
        date: "2025-06-22",
        questions: 23,
        players: ["B","N","M","H"],
        winner: ["B"],
        accuracy: 38.59
    },

    123: {
        date: "2025-06-24",
        questions: 18,
        players: ["H","N","1","B"],
        winner: ["H"],
        accuracy: 52.78
    },

    124: {
        date: "2025-06-29",
        questions: 19,
        players: ["A","B","1","N","U","M"],
        winner: ["A"],
        accuracy: 40.79
    },

    125: {
        date: "2025-06-30",
        questions: 14,
        players: ["B","M","U","N","1"],
        winner: ["B","M"],
        accuracy: 37.14
    },

    126: {
        date: "2025-07-03",
        questions: 19,
        players: ["1","N","A","B"],
        winner: ["N","1"],
        accuracy: 38.16
    },

    127: {
        date: "2025-07-06",
        questions: 13,
        players: ["B","M","1"],
        winner: ["B","1"],
        accuracy: 66.67
    },

    128: {
        date: "2025-07-13",
        questions: 19,
        players: ["A","1","B","N","M"],
        winner: ["A"],
        accuracy: 38.95
    },

    129: {
        date: "2025-07-15",
        questions: 14,
        players: ["B","A","M","1","P","N"],
        winner: ["B","A"],
        accuracy: 56.55
    },

    130: {
        date: "2025-07-20",
        questions: 17,
        players: ["A","B","N","M"],
        winner: ["A"],
        accuracy: 52.21
    },

    131: {
        date: "2025-08-02",
        questions: 18,
        players: ["B","A","1","M","N"],
        winner: ["B","A"],
        accuracy: 43.33
    },

    132: {
        date: "2025-08-06",
        questions: 14,
        players: ["B","M","N","U"],
        winner: ["B"],
        accuracy: 58.93
    },

    133: {
        date: "2025-08-10",
        questions: 17,
        players: ["A","B","N","M"],
        winner: ["A"],
        accuracy: 58.82
    },

    134: {
        date: "2025-08-11",
        questions: 16,
        players: ["B","1","A","N","M"],
        winner: ["B"],
        accuracy: 59.38
    },

    135: {
        date: "2025-08-13",
        questions: 24,
        players: ["A","B","M","N","U","1"],
        winner: ["A"],
        accuracy: 32.64
    },

    136: {
        date: "2025-08-15",
        questions: 30,
        players: ["A","M","B","N","Z","1"],
        winner: ["A"],
        accuracy: 39.72,
        note:"元は全て4択クイズにして出題する予定だった。\nその後、4択クイズではない普通のクイズも追加した。\nしかし、4択クイズに4択クイズであることを記載し忘れ、混乱を招いた。"
    },

    137: {
        date: "2025-08-25",
        questions: 16,
        players: ["A","B","M","U","N"],
        winner: ["A"],
        accuracy: 33.12
    },

    138: {
        date: "2025-09-16",
        questions: 19,
        players: ["A","M","B","1"],
        winner: ["A"],
        accuracy: 49.34
    },

    139: {
        date: "2025-09-26",
        questions: 17,
        players: ["M","1"],
        winner: ["M"],
        accuracy: 26.47
    },

    140: {
        date: "2025-09-29",
        questions: 14,
        players: ["B","A","M","1"],
        winner: ["B"],
        accuracy: 34.82
    },

    141: {
        date: "2025-10-07",
        questions: 16,
        players: ["B","M","N","1"],
        winner: ["B"],
        accuracy: 40.62
    },

    142: {
        date: "2025-10-14",
        questions: 15,
        players: ["B","A","1","M","N"],
        winner: ["B"],
        accuracy: 50.83
    },

    143: {
        date: "2025-10-21",
        questions: 17,
        players: ["A","B","1","N"],
        winner: ["A"],
        accuracy: 38.24
    },

    144: {
        date: "2025-11-01",
        questions: 18,
        players: ["B","A","M","N"],
        winner: ["B"],
        accuracy: 46.53
    },

    145: {
        date: "2025-11-09",
        questions: 30,
        players: ["B","M"],
        winner: ["B","M"],
        accuracy: 46.67,
        note:"全て4択クイズであった。この形式の影響で、愛戦は参加を拒否した。"
    },

    146: {
        date: "2025-11-12",
        questions: 15,
        players: ["N","M","A","B"],
        winner: ["N"],
        accuracy: 50.83
    },

    147: {
        date: "2025-11-22",
        questions: 20,
        players: ["A","M","B","1"],
        winner: ["A"],
        accuracy: 31.87
    },

    148: {
        date: "2025-11-27",
        questions: 14,
        players: ["A","B","M","1","P","N"],
        winner: ["A"],
        accuracy: 42.86
    },

    149: {
        date: "2025-12-04",
        questions: 13,
        players: ["A","M","B","1"],
        winner: ["A"],
        accuracy: 44.23
    },

    150: {
        date: "2025-12-28",
        questions: 60,
        players: ["A","B","M","N"],
        winner: ["A"],
        accuracy: 42.08
    },

    151: {
        date: "2026-01-03",
        questions: 21,
        players: ["A","M","B","N","U","Y"],
        winner: ["A"],
        accuracy: 47.62
    },

    152: {
        date: "2026-01-13",
        questions: 20,
        players: ["A","M","B","N"],
        winner: ["A"],
        accuracy: 22.5
    },

    153: {
        date: "2026-01-20",
        questions: 16,
        players: ["B","M","A"],
        winner: ["B"],
        accuracy: 52.08
    },

    154: {
        date: "2026-01-26",
        questions: 19,
        players: ["A","M","B"],
        winner: ["A"],
        accuracy: 37.72
    },

    155: {
        date: "2026-02-06",
        questions: 15,
        players: ["A","B","N","1"],
        winner: ["A"],
        accuracy: 32.5
    },

    156: {
        date: "2026-02-23",
        questions: 30,
        players: ["A","B","M","U"],
        winner: ["A"],
        accuracy: 57.92
    },

    157: {
        date: "2026-02-28",
        questions: 14,
        players: ["A","B","M"],
        winner: ["A"],
        accuracy: 39.29
    },

    158: {
        date: "2026-03-01",
        questions: 19,
        players: ["A","M","B"],
        winner: ["A"],
        accuracy: 38.6
    },

    159: {
        date: "2026-03-03",
        questions: 15,
        players: ["M","A","B"],
        winner: ["M"],
        accuracy: 72.22
    },

    160: {
        date: "2026-03-14",
        questions: 60,
        players: ["A","B","M"],
        winner: ["A"],
        accuracy: 15.28
    },

    161: {
        date: "2026-03-18",
        questions: 18,
        players: ["A","B","U"],
        winner: ["A"],
        accuracy: 44.44
    },

    162: {
        date: "2026-03-27",
        questions: 17,
        players: ["A","M","B"],
        winner: ["A"],
        accuracy: 40.2
    },

    163: {
        date: "2026-04-11",
        questions: 15,
        players: ["B","A","N"],
        winner: ["B","A"],
        accuracy: 45.0
    },

    164: {
        date: "2026-04-27",
        questions: 24,
        players: ["B","N","M",],
        winner: ["B"],
        accuracy: 36.11
    },

    165: {
        date: "2026-05-17",
        questions: 26,
        players: ["A","B","N","M","P"],
        winner: ["A"],
        accuracy: 39.62
    },

    166: {
        date: "2026-06-08",
        questions: 14,
        players: ["A","B","P"],
        winner: ["A"],
        accuracy: 35.71
    },

    167: {
        date: "2026-07-03",
        questions: 17,
        players: ["B","A","N","U","P"],
        winner: ["B"],
        accuracy: 24.12
    },

    168: {
        date: "2026-07-15",
        questions: 12,
        players: ["A","M","B","N"],
        winner: ["A"],
        accuracy: 37.5
    },

    169: {
        date: "2026-07-31",
        questions: 23,
        players: ["A","B","P","Y"],
        winner: ["A"],
        accuracy: 42.93
    },

    170: {
        date: "2026-08-18",
        questions: 50,
        players: ["A","B","P"],
        winner: ["A"],
        accuracy: 21.0
    },

    171: {
        date: "2026-08-25",
        questions: 14,
        players: ["B","A","P"],
        winner: ["B","A"],
        accuracy: 60.71
    },

    172: {
        date: "2026-09-01",
        questions: 19,
        players: ["A","B","P"],
        winner: ["A"],
        accuracy: 51.75
    },

    173: {
        date: "2026-09-10",
        questions: 22,
        players: ["A","P","N","B","Y","U"],
        winner: ["A"],
        accuracy: 32.58
    },

    174: {
        date: "2026-09-24",
        questions: 26,
        players: ["P","A","Y","B"],
        winner: ["P","A"],
        accuracy: 54.33
    },

    175: {
        date: "2026-09-26",
        questions: 29,
        players: ["P","N","A","M","B","Y"],
        winner: ["P","N"],
        accuracy: 49.43
    },

    176: {
        date: "2026-10-02",
        questions: 15,
        players: ["P","A","B","N"],
        winner: ["P"],
        accuracy: 84.17
    },

    177: {
        date: "2026-10-05",
        questions: 21,
        players: ["A","B","P","N"],
        winner: ["A"],
        accuracy: 74.4
    },

    178: {
        date: "2026-10-08",
        questions: 23,
        players: ["A","N","B","P","Y"],
        winner: ["A","N"],
        accuracy: 65.22
    },

    179: {
        date: "2026-10-13",
        questions: 17,
        players: ["A","B","P","Y","N"],
        winner: ["A"],
        accuracy: 57.65
    },

    180: {
        date: "2026-10-17",
        questions: 40,
        players: ["B","A","P","N","Y"],
        winner: ["B"],
        accuracy: 59.5
    },

    181: {
        date: "2026-10-20",
        questions: 11,
        players: ["A","B","N","P"],
        winner: ["A"],
        accuracy: 72.73
    },

    182: {
        date: "2026-11-04",
        questions: 27,
        players: ["A","B","N","Y"],
        winner: ["A"],
        accuracy: 43.52
    },

    183: {
        date: "2026-11-06",
        questions: 16,
        players: ["A","B","N"],
        winner: ["A"],
        accuracy: 56.25
    },

    184: {
        date: "2026-11-11",
        questions: 13,
        players: ["A","B","N","Y"],
        winner: ["A"],
        accuracy: 49.04
    },

    185: {
        date: "2026-11-21",
        questions: 16,
        players: ["A","B","N","Y"],
        winner: ["A"],
        accuracy: 40.62
    },

    186: {
        date: "2026-11-26",
        questions: 16,
        players: ["N","B","Y"],
        winner: ["N","B"],
        accuracy: 33.33
    },

    187: {
        date: "2026-11-29",
        questions: 30,
        players: ["Y","B","N"],
        winner: ["Y"],
        accuracy: 33.33
    },

    188: {
        date: "2026-11-29",
        questions: 21,
        players: ["N","B","Y"],
        winner: ["N","B"],
        accuracy: 45.24
    },

    189: {
        date: "2026-11-29",
        questions: 20,
        players: ["N","Y","B"],
        winner: ["N"],
        accuracy: 65.0
    },

    190: {
        date: "2026-12-01",
        questions: 34,
        players: ["A","B","Y","N"],
        winner: ["A"],
        accuracy: 67.65
    },

    191: {
        date: "2026-12-03",
        questions: 25,
        players: ["N","B","Y"],
        winner: ["N"],
        accuracy: 45.33
    },

    192: {
        date: "2026-12-05",
        questions: 16,
        players: ["A","B","N","Y"],
        winner: ["A"],
        accuracy: 41.41
    },

    193: {
        date: "2026-12-08",
        questions: 38,
        players: ["N","A","B","M","Y"],
        winner: ["N","A"],
        accuracy: 60.0,
        note:"今までみんはやで使われた名前を見て、誰の名前かを答えるクイズであった。"
    },

    194: {
        date: "2026-12-10",
        questions: 280,
        players: ["A","B","N","Y"],
        winner: ["A"],
        accuracy: 43.304
    },

    195: {
        date: "2026-12-12",
        questions: 18,
        players: ["A","N","B"],
        winner: ["A"],
        accuracy: 62.037
    },

    196: {
        date: "2026-12-14",
        questions: 30,
        players: ["A","Y","B","N"],
        winner: ["A"],
        accuracy: 12.083,
        note:"バナナさんの「とっても楽しいクイズ」と似た形式のクイズを開催した。\n当然ながら結果はカスであった。"
    },

    197: {
        date: "2026-12-16",
        questions: 30,
        players: ["A","B","N","Y"],
        winner: ["A"],
        accuracy: 44.167
    },

    198: {
        date: "2026-12-19",
        questions: 13,
        players: ["A","N","B","Y"],
        winner: ["A"],
        accuracy: 39.423
    },

    199: {
        date: "",
        questions: null,
        players: [],
        winner: [],
        accuracy: null
    },

    200: {
        date: "",
        questions: null,
        players: [],
        winner: [],
        accuracy: null
    }

};
