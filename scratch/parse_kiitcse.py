import urllib.request
import re
from bs4 import BeautifulSoup

url = "https://raw.githubusercontent.com/bibekchandsah/kiitcse/main/1st_Semester_Videos.html"
html = urllib.request.urlopen(url).read().decode('utf-8')

soup = BeautifulSoup(html, 'html.parser')

print("=== CARDS AND LINKS IN 1ST SEMESTER VIDEOS ===")
cards = soup.find_all(['div', 'a', 'iframe', 'li'])

links = []
for a in soup.find_all('a', href=True):
    href = a['href']
    text = a.get_text(strip=True)
    if href != '#' and not href.startswith('javascript'):
        links.append((text, href))

for text, href in links:
    print(f"[{text}] -> {href}")

# Also find YouTube embeds / buttons
print("\n=== ALL IFRAMES / EMBEDS ===")
for iframe in soup.find_all('iframe', src=True):
    print(iframe['src'])
