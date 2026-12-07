
// =========================
// 基本設定
// =========================

const totalItems = Math.max(
    200,
    ...Object.keys(descriptions).map(Number)
);

const container =
    document.getElementById("item-container");

const modal =
    document.getElementById("modal");


// =========================
// 絞り込み用の要素を取得
// =========================

const filterPlayer =
    document.getElementById("filter-player");

const filterWinner =
    document.getElementById("filter-winner");

const filterQuestions =
    document.getElementById("filter-questions");

const filterStart =
    document.getElementById("filter-start");

const filterEnd =
    document.getElementById("filter-end");

const toggleFilter =
    document.getElementById("toggle-filter");

const filterPanel =
    document.getElementById("filter-panel");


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
// クイズの要素を自動生成
// =========================

for (let i = 1; i <= totalItems; i++) {

    const item = document.createElement("button");

    item.className = "item";
    item.type = "button";
    item.dataset.id = i;

    item.innerHTML = `
        <img src="images/${i}.jpg"
             alt="Quiz${i}"
             loading="lazy">

        <span class="item-number">${i}</span>
    `;

    item.addEventListener("click", function () {

        openModal(i);

    });

    container.appendChild(item);

}


// =========================
// 参加者・優勝者の選択肢
// =========================

const playerSet = new Set();
const winnerSet = new Set();


for (const data of Object.values(descriptions)) {

    // 参加者

    if (Array.isArray(data.players)) {

        for (const player of data.players) {

            if (player) {

                playerSet.add(player);

            }

        }

    }


    // 優勝者

    for (const winner of getWinners(data)) {

        winnerSet.add(winner);

    }

}


// =========================
// 参加者の選択肢を生成
// =========================

for (const player of [...playerSet].sort()) {

    const option = document.createElement("option");

    // 内部では識別コードを使用

    option.value = player;

    // 画面上では実際の名前を表示

    option.textContent = getPlayerName(player);

    filterPlayer.appendChild(option);

}


// =========================
// 優勝者の選択肢を生成
// =========================

for (const winner of [...winnerSet].sort()) {

    const option = document.createElement("option");

    // 内部では識別コードを使用

    option.value = winner;

    // 画面上では実際の名前を表示

    option.textContent = getPlayerName(winner);

    filterWinner.appendChild(option);

}


// =========================
// 概要のポップアップ
// =========================

function openModal(id) {

    const data = descriptions[id];

    document.getElementById("modal-title")
        .textContent = id;

    document.getElementById("modal-image")
        .src = `images/${id}.jpg`;

    document.getElementById("modal-image")
        .alt = `Quiz${id}`;

    let description;


    if (data) {

        // 日付

        const date = data.date
            ? data.date.replace(/-/g, "/")
            : "未登録";


        // 問題数

        const questions = data.questions != null
            ? `${data.questions}問`
            : "未登録";


        // 参加者（名前に変換）

        const players = data.players?.length
            ? data.players.map(getPlayerName).join("、")
            : "未登録";


        // 優勝者（複数対応・名前に変換）

        const winners = getWinners(data);

        const winner = winners.length > 0
            ? winners.map(getPlayerName).join("、")
            : "未登録";


        // 総合正答率

        const accuracy = data.accuracy != null
            ? `${Number(data.accuracy).toFixed(2)}%`
            : "未登録";


        // 概要を生成

        description = `Quiz${id}

日付：${date}
問題数：${questions}
参加者：${players}
優勝者：${winner}
総合正答率：${accuracy}`;

if (data.note && data.note.trim() !== "") {

    description += `\n\n${data.note}`;

}

    } else {

        description = "概要はまだ登録されていません。";

    }


    document.getElementById("modal-description")
        .textContent = description;

    modal.showModal();

}


// =========================
// ポップアップを閉じる
// =========================

document.getElementById("close-modal")
    .addEventListener("click", function () {

        modal.close();

    });


// ポップアップの外側をクリック

modal.addEventListener("click", function (event) {

    const rect = modal.getBoundingClientRect();

    if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
    ) {

        modal.close();

    }

});


// =========================
// 絞り込み処理
// =========================

function applyFilter() {

    const player = filterPlayer.value;
    const winner = filterWinner.value;
    const questions = filterQuestions.value;
    const start = filterStart.value;
    const end = filterEnd.value;


    // 日付の入力チェック

    if (start && end && start > end) {

        alert("開始日は終了日以前にしてください。");

        return;

    }


    // 問題数の入力チェック

    if (!filterQuestions.checkValidity()) {

        filterQuestions.reportValidity();

        return;

    }


    let count = 0;

    const items =
        document.querySelectorAll(".item");


    for (const item of items) {

        const id = Number(item.dataset.id);

        const data = descriptions[id] || {};

        let match = true;


        // 参加者の判定

        if (
            player &&
            !data.players?.includes(player)
        ) {

            match = false;

        }


        // 優勝者の判定

        if (
            winner &&
            !getWinners(data).includes(winner)
        ) {

            match = false;

        }


        // 問題数の判定

        if (
            questions !== "" &&
            data.questions !== Number(questions)
        ) {

            match = false;

        }


        // 開始日の判定

        if (
            start &&
            (!data.date || data.date < start)
        ) {

            match = false;

        }


        // 終了日の判定

        if (
            end &&
            (!data.date || data.date > end)
        ) {

            match = false;

        }


        // 表示・非表示の切り替え

        item.hidden = !match;

        if (match) {

            count++;

        }

    }


    // 表示件数

    document.getElementById("result-count")
        .textContent =
        `${count} / ${totalItems} 件を表示中`;

}


// =========================
// 絞り込みボタン
// =========================

document.getElementById("apply-filter")
    .addEventListener("click", applyFilter);


// =========================
// 絞り込み解除ボタン
// =========================

document.getElementById("reset-filter")
    .addEventListener("click", function () {

        filterPlayer.value = "";
        filterWinner.value = "";
        filterQuestions.value = "";
        filterStart.value = "";
        filterEnd.value = "";

        applyFilter();

    });


// =========================
// 絞り込みメニューの開閉
// =========================

toggleFilter.addEventListener("click", function () {

    filterPanel.hidden = !filterPanel.hidden;


    if (filterPanel.hidden) {

        toggleFilter.textContent = "絞り込み ▼";

        toggleFilter.setAttribute(
            "aria-expanded", "false"
        );

    } else {

        toggleFilter.textContent = "絞り込み ▲";

        toggleFilter.setAttribute(
            "aria-expanded", "true"
        );

    }

});


// =========================
// 初期表示
// =========================

applyFilter();
