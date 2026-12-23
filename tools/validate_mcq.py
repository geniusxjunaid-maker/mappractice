"""Validate an MCQ JSON file.  Usage: python3 validate_mcq.py FILE.json CHAPTER_ID=MIN_COUNT ..."""
import json, sys, collections, re
path = sys.argv[1]
want = dict(a.split('=') for a in sys.argv[2:])
data = json.load(open(path))
errs = []
seen = set()
cnt = collections.Counter()
BAD = re.compile(r'all of the above|none of the above|both a and b|both \(a\)|option [a-d]\b|\(a\)|\(b\)', re.I)
for i, q in enumerate(data):
    tag = f'#{i} [{q.get("chapterId")}]'
    for k in ('chapterId', 'prompt', 'options', 'answer', 'explanation'):
        if k not in q or not q[k]:
            errs.append(f'{tag} missing {k}')
    if errs and errs[-1].startswith(tag):
        continue
    if q['chapterId'] not in want: errs.append(f'{tag} unknown chapterId')
    if not isinstance(q['options'], list) or len(q['options']) != 4: errs.append(f'{tag} needs exactly 4 options')
    elif len(set(o.strip().lower() for o in q['options'])) != 4: errs.append(f'{tag} duplicate options')
    if q['answer'] not in q['options']: errs.append(f'{tag} answer not identical to an option')
    if q['prompt'].strip().lower() in seen: errs.append(f'{tag} duplicate prompt')
    seen.add(q['prompt'].strip().lower())
    if any(BAD.search(o) for o in q['options']) or BAD.search(q['prompt']): errs.append(f'{tag} banned phrase')
    cnt[q['chapterId']] += 1
for c, m in want.items():
    if cnt[c] < int(m): errs.append(f'chapter {c}: {cnt[c]} < required {m}')
print('counts', dict(cnt))
print('OK' if not errs else '\n'.join(errs))
sys.exit(1 if errs else 0)
