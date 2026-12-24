from pathlib import Path
import base64, json, sys
root = Path(__file__).resolve().parent
src = root / "src"
images = {path.stem:'data:image/jpeg;base64,'+base64.b64encode(path.read_bytes()).decode() for path in (root/'assets').glob('*.jpg')}
code = '\n'.join((src / (name+'.js')).read_text() for name in ['registry','geometry','render','arcade','boutiques','court','controls'])
html = (src/'page.html').read_text().replace('/*SOURCES*/','const photos='+json.dumps(images)+';\n'+code)
Path(sys.argv[1] if len(sys.argv)>1 else root/'index.html').write_text(html)
