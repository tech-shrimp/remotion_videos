import requests
import os

def download_file(url, filename):
    print(f"正在下载: {filename}")
    response = requests.get(url, stream=True)
    response.raise_for_status()
    
    with open(filename, 'wb') as f:
        total_size = int(response.headers.get('content-length', 0))
        downloaded = 0
        for chunk in response.iter_content(chunk_size=8192):
            if chunk:
                f.write(chunk)
                downloaded += len(chunk)
                if total_size > 0:
                    percent = (downloaded / total_size) * 100
                    print(f"\r进度: {percent:.1f}%", end='')
    print(f"\n下载完成: {filename}")

if __name__ == "__main__":
    url = "https://raw.githubusercontent.com/TapXWorld/ChinaTextbook/master/高中/物理/人教版-人民教育出版社/普通高中教科书·物理必修 第二册.pdf"
    filename = "普通高中教科书·物理必修 第二册.pdf"
    
    download_file(url, filename)
