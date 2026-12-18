import re
import sys
from pathlib import Path


path = Path(sys.argv[1])
html = path.read_text(encoding="utf-8")
nav_link = '<a href="/anniversary/">One year of EZ</a>'

nav = re.search(r"(<nav\b[^>]*>)(.*?)(</nav>)", html, flags=re.IGNORECASE | re.DOTALL)
if nav and 'href="/anniversary/"' not in nav.group(2):
    insert_at = nav.start(3)
    html = html[:insert_at] + nav_link + html[insert_at:]

popup_script = '<script src="/anniversary-popup.js" defer></script>'
if "</body>" not in html:
    raise SystemExit("Fetched homepage has no closing body tag")
if popup_script not in html:
    html = html.replace("</body>", popup_script + "\n</body>", 1)

path.write_text(html, encoding="utf-8")
