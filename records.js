
// =========================
// クイズデータの取得
// =========================

const quizzes = Object.entries(descriptions)

    .map(([id, data]) => ({
        id: Number(id),
        ...data
    }))

    .sort((a, b) => a.id - b.id);


// =========================
// 優勝者を配列として取得
// =========================

function getWinners(data) {

    const winners = Array.isArray(data?.winner)
        ? data.winner
        : [data?.winner];

    return [...new Set(winners.filter(
        name => typeof name === "string"
        && name.trim() !== ""
    ))];

}


// =========================
// 参加履歴・優勝履歴
// =========================

const participationHistory = new Map();

const winHistory = new Map();


// =========================
// 履歴を追加する関数
// =========================

function addHistory(history, player, id) {

    if (!history.has(player)) {

        history.set(player, []);

    }

    history.get(player).push(id);

}


// =========================
// 全クイズを集計
// =========================

for (const quiz of quizzes) {

    // 参加者を取得（重複を除外）

    const players = [
        ...new Set(quiz.players || [])
    ];

    for (const player of players) {

        if (player) {

            addHistory(
                participationHistory,
                player,
                quiz.id
            );

        }

    }


    // 優勝者を取得（複数優勝対応）

    for (const winner of getWinners(quiz)) {

        addHistory(
            winHistory,
            winner,
            quiz.id
        );

    }

}


// =========================
// 表に行を追加する関数
// =========================

function addRow(tbody, values, rank) {

    const row = document.createElement("tr");

    if (rank <= 3) {

        row.classList.add(`rank-${rank}`);

    }

    for (const value of values) {

        const cell = document.createElement("td");

        cell.textContent = value;

        row.appendChild(cell);

    }

    tbody.appendChild(row);

}


// =========================
// データがない場合の表示
// =========================

function showEmpty(tbody, columns) {

    const row = document.createElement("tr");

    const cell = document.createElement("td");

    cell.colSpan = columns;

    cell.textContent = "記録がありません。";

    cell.className = "empty-record";

    row.appendChild(cell);

    tbody.appendChild(row);

}


// =========================
// 通常ランキングの作成
// =========================

function renderRanking(history, elementId) {

    const tbody =
        document.getElementById(elementId);

    tbody.innerHTML = "";


    const ranking = [...history.entries()]

        .map(([player, ids]) => ({
            player: player,
            count: ids.length
        }))

        .filter(record => record.count > 0)

        .sort((a, b) =>
            b.count - a.count ||
            a.player.localeCompare(b.player, "ja")
        );


    if (ranking.length === 0) {

        showEmpty(tbody, 3);

        return;

    }


    let rank = 0;

    let previousCount = null;


    ranking.forEach((record, index) => {

        // 同じ回数の場合は同順位

        if (record.count !== previousCount) {

            rank = index + 1;

        }


        addRow(
            tbody,
            [
                `${rank}位`,
                getPlayerName(record.player),
                `${record.count}回`
            ],
            rank
        );


        previousCount = record.count;

    });

}


// =========================
// 連続記録の取得
// =========================

function getStreaks(history, minimum) {

    const records = [];


    for (const [player, ids] of history) {

        if (ids.length === 0) {

            continue;

        }


        let start = ids[0];

        let end = ids[0];


        for (let i = 1; i < ids.length; i++) {

            const current = ids[i];


            // Quiz番号が連続している場合

            if (current === end + 1) {

                end = current;

            } else {


                // 連続記録を保存

                records.push({

                    player: player,

                    start: start,

                    end: end,

                    count: end - start + 1

                });


                // 新しい連続記録を開始

                start = current;

                end = current;

            }

        }


        // 最後の連続記録を保存

        records.push({

            player: player,

            start: start,

            end: end,

            count: end - start + 1

        });

    }


    return records

        // 指定された回数以上の記録を取得

        .filter(record =>
            record.count >= minimum
        )

        // 連続回数が多い順に並べ替え

        .sort((a, b) =>
            b.count - a.count ||
            a.start - b.start ||
            a.player.localeCompare(b.player, "ja")
        );

}


// =========================
// 連続記録の表示（共通処理）
// =========================

function renderGroupedStreaks(
    history,
    elementId,
    minimum
) {

    const tbody =
        document.getElementById(elementId);

    tbody.innerHTML = "";


    // 指定回数以上の記録を取得

    const records = getStreaks(
        history,
        minimum
    );


    if (records.length === 0) {

        showEmpty(tbody, 3);

        return;

    }


    // 同じ連続回数ごとに分類

    const groups = new Map();


    for (const record of records) {

        if (!groups.has(record.count)) {

            groups.set(record.count, []);

        }

        groups.get(record.count).push(record);

    }


    // 回数の多い順に表示

    for (const [count, group] of groups) {

        group.forEach((record, index) => {

            const row =
                document.createElement("tr");


            if (index === 0) {

                row.classList.add(
                    "streak-group-start"
                );


                // 回数のセルを作成

                const countCell =
                    document.createElement("td");

                countCell.textContent =
                    `${count}回`;

                countCell.rowSpan = group.length;

                countCell.className =
                    "streak-count";

                row.appendChild(countCell);

            }


            // プレイヤー名

            const playerCell =
                document.createElement("td");

            playerCell.textContent =
                getPlayerName(record.player);

            row.appendChild(playerCell);


            // 連続記録の期間

            const periodCell =
                document.createElement("td");

            periodCell.textContent =
                `Quiz${record.start}〜${record.end}`;

            row.appendChild(periodCell);


            tbody.appendChild(row);

        });

    }

}


// =========================
// 各種ランキングの表示
// =========================


// 参加数ランキング

renderRanking(
    participationHistory,
    "participation-ranking"
);


// 優勝回数ランキング

renderRanking(
    winHistory,
    "win-ranking"
);


// 連続参加記録（10回以上）

renderGroupedStreaks(
    participationHistory,
    "participation-streak",
    10
);


// 連続優勝記録（3回以上）

renderGroupedStreaks(
    winHistory,
    "win-streak",
    3
);
