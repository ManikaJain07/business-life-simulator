import re, json
t=open('levels.md',encoding='utf8').read()
parts=re.split(r'^## LEVEL (\d+) — (.+)$',t,flags=re.M)
levels=[]
def grab(label,s):
    m=re.search(r'\*\*'+label+r':\s?\*\*\s*(.+?)(?=\n\n|\Z)',s,flags=re.S)
    return m.group(1).strip() if m else ''
for i in range(1,len(parts),3):
    n=int(parts[i]); title=parts[i+1].strip(); body=parts[i+2]
    # cut trailing chapter headings / field guide
    body=re.split(r'\n(?:CHAPTER \d+ —|# )',body)[0]
    ch=[]
    for k in (1,2,3):
        m=re.search(r'\*\*Challenge %d:\s?\*\*\s*(.+?)\n\n\*\*Suggested decision and why:\s?\*\*\s*(.+?)(?=\n\n|\Z)'%k,body,flags=re.S)
        ch.append({'q':m.group(1).strip(),'a':m.group(2).strip()} if m else None)
    levels.append({'n':n,'title':title,'story':grab('Story',body),'learn':grab('Learn',body),'challenges':ch})
print(len(levels), [l['n'] for l in levels if None in l['challenges'] or not l['story'] or not l['learn']])
json.dump(levels,open('levels_raw.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print(levels[99])
