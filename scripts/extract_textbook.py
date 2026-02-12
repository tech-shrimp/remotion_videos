import pdfplumber
import os

pdf_path = r"c:\Users\techshrimp\Desktop\remotion_videos\scripts\普通高中教科书·物理必修 第二册.pdf"

print("正在读取 PDF 文件...")

all_text = ""
with pdfplumber.open(pdf_path) as pdf:
    print(f"总页数: {len(pdf.pages)}")
    
    for i, page in enumerate(pdf.pages):
        text = page.extract_text()
        if text:
            all_text += f"\n\n=== 第 {i+1} 页 ===\n"
            all_text += text

# 保存全文到文件
with open("textbook_content.txt", "w", encoding="utf-8") as f:
    f.write(all_text)

print("\n全文已保存到 textbook_content.txt")

# 查找与圆周运动相关的内容
print("\n" + "="*60)
print("正在查找圆周运动相关内容...")
print("="*60)

keywords = ["圆周运动", "圆形运动", "向心力", "向心加速度", "例题"]

lines = all_text.split("\n")
found_examples = []
current_example = []
in_example = False

for line in lines:
    # 检查是否包含关键词
    if any(keyword in line for keyword in keywords):
        if "例题" in line:
            if current_example:
                found_examples.append("\n".join(current_example))
            current_example = [line]
            in_example = True
        elif in_example:
            current_example.append(line)
    elif in_example:
        # 检查是否是新的标题或结束
        if any(keyword in line for keyword in ["练习", "习题", "问题", "思考", "讨论"]):
            found_examples.append("\n".join(current_example))
            current_example = []
            in_example = False
        else:
            current_example.append(line)

if current_example:
    found_examples.append("\n".join(current_example))

print(f"\n找到 {len(found_examples)} 个可能的例题/段落：\n")

for i, example in enumerate(found_examples, 1):
    print(f"\n{'='*60}")
    print(f"内容 {i}:")
    print(f"{'='*60}")
    print(example[:2000])  # 只显示前2000字符
