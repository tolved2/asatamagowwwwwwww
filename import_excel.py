
from pathlib import Path
from openpyxl import load_workbook
from datetime import datetime, date
import re
import json


# =========================
# ファイルの設定
# =========================

base = Path(__file__).resolve().parent

excel_file = base / "quiz.xlsx"
data_file = base / "data.js"
output_file = base / "data_imported.js"


# =========================
# Excelの読み込み
# =========================

workbook = load_workbook(
    excel_file,
    data_only=True
)

sheet = workbook.active

records = {}


# =========================
# 既存のデータを取得
# =========================

if data_file.exists():

    old_data = data_file.read_text(
        encoding="utf-8-sig"
    )

    pattern = r'(\d+)\s*:\s*\{([^{}]*)\}'

    for match in re.finditer(pattern, old_data):

        quiz_id = int(match.group(1))
        body = match.group(2)


        # 日付

        old_date = re.search(
            r'date\s*:\s*("(?:\\.|[^"\\])*")',
            body
        )


        # 問題数

        old_questions = re.search(
            r'questions\s*:\s*(null|\d+)',
            body
        )


        # 参加者

        players = re.search(
            r'players\s*:\s*(\[[^\]]*\])',
            body
        )


        # 優勝者（複数対応）

        winner = re.search(
            r'winner\s*:\s*(\[[^\]]*\]|"(?:\\.|[^"\\])*")',
            body
        )


        # 総合正答率

        old_accuracy = re.search(
            r'accuracy\s*:\s*(null|\d+(?:\.\d+)?)',
            body
        )


        # 優勝者を配列に統一

        winners = (
            json.loads(winner.group(1))
            if winner else []
        )

        if isinstance(winners, str):

            winners = [winners] if winners else []


        # 既存データを保存

        records[quiz_id] = {

            "date": (
                json.loads(old_date.group(1))
                if old_date else ""
            ),

            "questions": (
                json.loads(old_questions.group(1))
                if old_questions else None
            ),

            "players": (
                json.loads(players.group(1))
                if players else []
            ),

            "winner": winners,

            "accuracy": (
                json.loads(old_accuracy.group(1))
                if old_accuracy else None
            )

        }


# =========================
# Excelデータの取得
# =========================

for row in range(2, sheet.max_row + 1):

    # A列：Quiz番号
    quiz = sheet.cell(row, 1).value

    # B列：日付
    quiz_date = sheet.cell(row, 2).value

    # C列：総合正答率
    accuracy_cell = sheet.cell(row, 3)

    # G列：問題数×10
    score = sheet.cell(row, 7).value


    if quiz is None:

        continue


    # =====================
    # Quiz番号
    # =====================

    match = re.fullmatch(
        r"(?:Quiz\s*)?(\d+)(?:\.0+)?",
        str(quiz).strip(),
        re.IGNORECASE
    )

    if not match:

        continue

    quiz_id = int(match.group(1))


    # =====================
    # 日付
    # =====================

    if isinstance(quiz_date, (datetime, date)):

        quiz_date = quiz_date.strftime(
            "%Y-%m-%d"
        )

    elif quiz_date:

        quiz_date = str(quiz_date).strip()

        try:

            quiz_date = datetime.fromisoformat(
                quiz_date.replace("/", "-")
            ).strftime("%Y-%m-%d")

        except ValueError:

            parsed = re.match(
                r"^(\d{4})[/-](\d{1,2})[/-](\d{1,2})",
                quiz_date
            )

            if parsed:

                y, m, d = map(int, parsed.groups())

                quiz_date = date(y, m, d).isoformat()

            else:

                raise ValueError(
                    f"Quiz{quiz_id}：日付を変換できません。"
                )

    else:

        quiz_date = ""


    # =====================
    # 問題数
    # =====================

    if score is not None:

        question_value = float(score) / 10

        if not question_value.is_integer():

            raise ValueError(
                f"Quiz{quiz_id}：問題数が整数になりません。"
            )

        questions = int(question_value)

    else:

        questions = None


    # =====================
    # 総合正答率
    # =====================

    accuracy = accuracy_cell.value

    if accuracy is not None:

        if isinstance(accuracy, str):

            accuracy = float(
                accuracy.replace("%", "").strip()
            )

        elif "%" in accuracy_cell.number_format:

            accuracy = float(accuracy) * 100

        accuracy = round(float(accuracy), 2)


    # =====================
    # 新規データの作成
    # =====================

    if quiz_id not in records:

        records[quiz_id] = {

            "date": "",
            "questions": None,
            "players": [],
            "winner": [],
            "accuracy": None

        }


    # =====================
    # Excelの情報を反映
    # =====================

    records[quiz_id]["date"] = quiz_date

    records[quiz_id]["questions"] = questions

    records[quiz_id]["accuracy"] = accuracy


    print(f"Quiz{quiz_id}：読み込み完了")


workbook.close()


# =========================
# JavaScriptの生成
# =========================

entries = []


for quiz_id, data in sorted(records.items()):

    lines = [
        f"    {quiz_id}: {{"
    ]


    fields = [

        "date",
        "questions",
        "players",
        "winner",
        "accuracy"

    ]


    for field in fields:

        value = json.dumps(
            data.get(field),
            ensure_ascii=False,
            allow_nan=False
        )

        lines.append(
            f"        {field}: {value}"
        )


    entry = (

        lines[0]
        + "\n"
        + ",\n".join(lines[1:])
        + "\n    }"

    )


    entries.append(entry)


content = (

    "const descriptions = {\n\n"
    + ",\n\n".join(entries)
    + "\n\n};\n"

)


output_file.write_text(
    content,
    encoding="utf-8"
)


print("----------------------------")
print(f"{len(records)}件のデータを生成しました。")
print(f"保存先：{output_file}")
