#!/usr/bin/env python3
"""Kiểm tra và xuất ngân hàng câu hỏi gốc ra public/content/bank<lớp>.js.
Chạy: python3 content-src/build_bank.py
Dừng với lỗi nếu: đáp án Toán không khớp biểu thức kiểm tra, đáp án không nằm trong lựa chọn,
lựa chọn bị trùng, câu hỏi bị trùng, mức không phải 1/2/3, hoặc thiếu bước giải.
"""
import json, os, runpy, sys
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'public', 'content')

def check(items, subj):
    errs, seen = [], set()
    for i, it in enumerate(items):
        tag = f"{subj}#{i} [{it['topic']}] {it['q'][:50]}"
        if it['lv'] not in (1, 2, 3): errs.append(f"{tag}: mức sai")
        if not it['steps']: errs.append(f"{tag}: thiếu bước giải")
        key = (it['topic'], it['q'])
        if key in seen: errs.append(f"{tag}: câu trùng")
        seen.add(key)
        o = it.get('opts')
        if o:
            if it['a'] not in o: errs.append(f"{tag}: đáp án '{it['a']}' không có trong lựa chọn")
            if len(set(o)) != len(o): errs.append(f"{tag}: lựa chọn trùng")
        c = it.get('calc')
        if c:
            v = eval(c, {'__builtins__': {}}, {'len': len, 'range': range})
            try: ok = abs(float(v) - float(it['a'].replace(' ', '').replace(',', '.'))) < 1e-9
            except ValueError: ok = False
            if not ok: errs.append(f"{tag}: calc={v} ≠ đáp án {it['a']}")
    return errs

def pack(it):
    d = {'lv': it['lv'], 'q': it['q'], 'a': it['a'], 's': it['steps']}
    if it.get('opts'): d['o'] = it['opts']
    if it.get('read'): d['r'] = 1; d['p'] = it['pid']
    if it.get('skill'): d['k'] = it['skill']
    return d

def build(g):
    f_toan, f_tv = (os.path.join(HERE, f'bank{g}_{x}.py') for x in ('toan', 'tv'))
    if not os.path.exists(f_toan) and not os.path.exists(f_tv): return
    toan = runpy.run_path(f_toan)['T'] if os.path.exists(f_toan) else []
    tvm = runpy.run_path(f_tv) if os.path.exists(f_tv) else {'T': [], 'P': {}}
    tv, P = tvm['T'], tvm['P']
    errs = check(toan, f'lớp {g} toan') + check(tv, f'lớp {g} tv')
    from collections import Counter
    for it in tv:
        if it.get('read') and it.get('pid') not in P: errs.append(f"lớp {g} tv [{it['topic']}]: thiếu bài đọc")
    for pid, c in Counter(it['pid'] for it in tv if it.get('read')).items():
        if c < 5: errs.append(f"lớp {g} tv bài đọc {pid}: chỉ có {c} câu, cần ít nhất 5")
    if errs:
        print('\n'.join(errs)); sys.exit(1)
    bank = {'toan': {}, 'tv': {}, 'passages': P}
    for subj, items in (('toan', toan), ('tv', tv)):
        for it in items: bank[subj].setdefault(it['topic'], []).append(pack(it))
    js = (f'/* Ngân hàng câu hỏi gốc lớp {g} – Góc học của bé tự soạn. Sinh tự động từ content-src/, đừng sửa tay. */\n'
          f'window.BANK=window.BANK||{{}};window.BANK[{g}]=' + json.dumps(bank, ensure_ascii=False, separators=(',', ':')) + ';\n')
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, f'bank{g}.js'), 'w', encoding='utf-8') as f: f.write(js)
    lv = lambda L: {k: sum(1 for x in L if x['lv'] == k) for k in (1, 2, 3)}
    print(f"lớp {g}: toan={len(toan)} {lv(toan)} chủ đề={len(bank['toan'])} | tv={len(tv)} {lv(tv)} bài đọc={len(P)} | {len(js)//1024} KB")

for g in (sys.argv[1:] or ['1', '2', '3', '4', '5']): build(int(g))
