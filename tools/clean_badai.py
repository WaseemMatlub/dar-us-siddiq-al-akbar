"""Bada'i' al-Sana'i': the digital text prints a misread word and then its correction in triple brackets, "word ( ( ( right word ) ) )".
This puts the right word in place of the misread one, so the page reads like the printed book. Paragraph numbers do not change.
Run from the top folder: python3 tools/clean_badai.py"""
import json, re, glob
RX = re.compile(r'\(\s*\(\s*\(\s*([^()]*?)\s*\)\s*\)\s*\)')
n = left = 0
def fix(t):
    global n, left
    while True:
        m = RX.search(t)
        if not m: break
        right = m.group(1).split(); before = t[:m.start()].rstrip().split(' '); k = len(right)
        if k and k <= 4 and len(before) >= k:
            old = before[-k:]; pre = re.match(r'^[({«"\[﴿]*', old[0]).group(0); post = re.search(r'[)}»"\]﴾،.:؛]*$', old[-1]).group(0)
            t = ' '.join(before[:-k] + [pre + ' '.join(right) + post]) + ' ' + t[m.end():].lstrip(); n += 1
        else: t = (t[:m.start()].rstrip() + ' ' + t[m.end():].lstrip()); left += 1
    t = re.sub(r'\(\s*\(\s*\(|\)\s*\)\s*\)', ' ', t)
    return re.sub(r'\s+([،؛.:])', r'\1', re.sub(r'  +', ' ', t)).strip()
for f in sorted(glob.glob('data/texts/badai/*.json')) + ['data/texts/badai.json']:
    D = json.load(open(f, encoding='utf-8')); L = D['sections'] if isinstance(D, dict) else D; ch = False
    for s in L:
        for key in ('h', 'parent'):
            if '( (' in (s.get(key) or ''): s[key] = fix(s[key]); ch = True
        for key in ('p', 'v'):
            for j, t in enumerate(s.get(key) or []):
                if '( (' in t or ') )' in t:
                    s[key][j] = fix(t); ch = True
    if ch: json.dump(D, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('put right', n, 'brackets dropped', left)
