from pathlib import Path
from html.parser import HTMLParser
import json, sqlite3, subprocess, sys

root = Path(__file__).resolve().parent
results = []

def check(name, condition, detail=""):
    results.append((name, bool(condition), detail))
    if not condition:
        raise AssertionError(f"{name} failed: {detail}")

class Parser(HTMLParser):
    def __init__(self):
        super().__init__(); self.tags=[]; self.labels=set(); self.inputs=[]; self.h1=0; self.buttons=0
    def handle_starttag(self, tag, attrs):
        d=dict(attrs); self.tags.append(tag)
        if tag=='label' and d.get('for'): self.labels.add(d['for'])
        if tag in ('input','select') and d.get('id'): self.inputs.append(d['id'])
        if tag=='h1': self.h1 += 1
        if tag=='button': self.buttons += 1

html = (root/'design'/'index.html').read_text(encoding='utf-8')
css = (root/'design'/'styles.css').read_text(encoding='utf-8')
parser = Parser(); parser.feed(html)
check('Design HTML has one H1', parser.h1 == 1, str(parser.h1))
check('Design HTML has landmarks', all(t in parser.tags for t in ['header','nav','main','footer']), str(parser.tags))
check('Form controls have labels', all(i in parser.labels for i in parser.inputs), f"labels={parser.labels} inputs={parser.inputs}")
check('CSS has mobile breakpoint', '@media (max-width: 860px)' in css)
check('CSS has focus-visible state', ':focus-visible' in css)
check('CSS has reduced-motion fallback', 'prefers-reduced-motion' in css)
check('No lorem ipsum placeholder', 'lorem' not in html.lower())

db_path = root/'database'/'validation.sqlite'
if db_path.exists(): db_path.unlink()
con = sqlite3.connect(db_path)
con.executescript((root/'database'/'schema.sql').read_text(encoding='utf-8'))
con.execute("INSERT INTO guardians VALUES ('g1','Test Guardian','guardian@example.test')")
con.execute("INSERT INTO students VALUES ('s1','g1','Test Student','active')")
con.execute("INSERT INTO teachers VALUES ('t1','Test Teacher','active')")
con.execute("INSERT INTO courses VALUES ('qaida-foundations','Qaida Foundations','Beginner',1)")
con.execute("INSERT INTO enrollments VALUES ('e1','s1','qaida-foundations','t1','active')")
row = con.execute("SELECT s.full_name, c.title, t.full_name FROM enrollments e JOIN students s ON s.id=e.student_id JOIN courses c ON c.id=e.course_id JOIN teachers t ON t.id=e.teacher_id WHERE e.id='e1'").fetchone()
check('Database relationship query', row == ('Test Student','Qaida Foundations','Test Teacher'), str(row))
try:
    con.execute("INSERT INTO enrollments VALUES ('e2','s1','qaida-foundations','t1','active')")
    duplicate_blocked = False
except sqlite3.IntegrityError:
    duplicate_blocked = True
check('Database duplicate enrollment blocked', duplicate_blocked)
con.close()

for rel in ['mobile/app.json','mobile/eas.json','desktop/tauri.conf.json']:
    json.loads((root/rel).read_text(encoding='utf-8'))
check('Mobile and desktop JSON configs parse', True)

node = subprocess.run(['node', str(root/'backend'/'api-test.mjs')], capture_output=True, text=True, timeout=30)
check('Node API and RBAC tests pass', node.returncode == 0, node.stdout + node.stderr)

lines = ['# VALIDATION_RESULTS.md', '', 'Validation fixtures in this folder are test-only and must not be used as production academy data.', '']
for name, ok, detail in results:
    lines.append(f"- {'PASS' if ok else 'FAIL'}: {name}" + (f" — {detail}" if detail and not ok else ''))
lines += ['', '## Blocked validations', '', '- Live Supabase Auth/RLS: BLOCKED until a Supabase project and secure credentials exist.', '- Android/iOS store builds: BLOCKED until Expo/store accounts, signing and EAS setup exist.', '- Signed Windows installer: BLOCKED until Rust/Windows build tooling and code signing exist.', '- Production imagery: RESEARCHED only until approved academy photography or generation briefs are supplied.']
(root/'VALIDATION_RESULTS.md').write_text('\n'.join(lines)+'\n', encoding='utf-8')
print('\n'.join(lines))
