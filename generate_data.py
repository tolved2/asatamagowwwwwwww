
from pathlib import Path

total = 200

entries = []

for i in range(1, total + 1):

    entry = f"""    {i}: {{
        date: "",
        questions: null,
        players: [],
        winner: "",
        accuracy: null
    }}"""

    entries.append(entry)

content = (
    "const descriptions = {\n\n"
    + ",\n\n".join(entries)
    + "\n\n};\n"
)

output = (
    Path(__file__).resolve().parent
    / "data_template.js"
)

output.write_text(content, encoding="utf-8")

print(f"{total}個分のテンプレートを生成しました。")
