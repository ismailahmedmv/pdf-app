import html,random,subprocess,sys,os,re
random.seed(int(sys.argv[1])); N=int(sys.argv[2])
dv='މުސާރަ ރުފިޔާ އޮފީސް ތާރީޚް ނަންބަރު މާލެ ބަނދަރު އެވެ ގައި އަދި ފައިލް އަހަރު'.split()
ar='تاريخ رقم مكتب مدينة من إلى كتاب يوم'.split()
he='תאריך מספר משרד עיר ספר יום של עם'.split()
en='USD MVR Reef IUL Trading'.split()
long='Agreement between Registration number Trading Company payment December invoice'.split()
d=lambda a,b: random.randint(a,b)
nums=[lambda:f"{d(2000,2030)}-{d(1,12):02}-{d(1,28):02}",lambda:f"{d(1,28)}-{d(1,12)}-{d(2000,2030)}",lambda:f"{d(1,28)}/{d(1,12)}/{d(2000,2030)}",
 lambda:f"{d(300,999)}-{d(1000,9999)}",lambda:f"{d(1,99)}%",lambda:f"{d(1,99)}.{d(1,9)}%",lambda:f"${d(1,999)}",lambda:f"#{d(1,99)}",lambda:f"{d(1,9)},{d(100,999)}.{d(10,99)}",
 lambda:f"{d(1,12)}:{d(10,59)}",lambda:f"+{d(100,999)}",lambda:f"-{d(1,99)}",lambda:f"{d(1,99)}+{d(1,99)}",lambda:f"{d(1,99)} - {d(1,99)}",lambda:f"{d(1,9)}-{d(1,9)}/{d(2000,2030)}",
 lambda:f"({d(1,99)}-{d(1,99)})",lambda:f"{d(1,99)}°",lambda:f"€{d(1,99)}",lambda:f"{d(1,99)}",lambda:f"{d(1,9)}.",lambda:f"{d(1,99)}, {d(1,99)}",lambda:f"{d(1,99)}--{d(1,99)}",lambda:f"{d(1,99)}/-"]
lines=[]
if len(sys.argv)>4:
    def br():
        o,c=random.choice(sys.argv[4].split(','))
        k=[random.choice(random.choice([dv,dv,en])) if random.random()<.6 else random.choice(nums[:23])() for _ in range(d(1,3))]
        return o+' '.join(x for x in k if x[0]!='(')+c
    nums=nums+[br]*22
LTR=len(sys.argv)>3 and sys.argv[3]=='ltr'
for i in range(N):
    w=random.choices([dv,ar,he],[5,2,2])[0]
    parts=[]
    for _ in range(d(2,5)):
        r=random.random()
        parts.append(random.choice(w) if r<.55 else random.choice(nums)() if r<.92 else random.choice(en))
    if not any(p in w for p in parts): parts.insert(0,random.choice(w))
    if LTR:
        a=random.randint(0,len(parts)); mid=parts
        parts=[random.choice(long) for _ in range(d(1,2))]+mid+[random.choice(long) for _ in range(d(1,2))]
        while sum(map(len,filter(lambda p:p[0].isascii() and p[0].isalpha(),parts)))<=1+2*sum(len(p) for p in parts if p in dv+ar+he): parts.insert(random.choice([0,len(parts)]),random.choice(long))
    lines.append(' '.join(parts))
open('lines.txt','w').write('\n'.join(lines)+'\n')
open('page.html','w').write("<meta charset=utf-8><style>@page{size:900px 700px;margin:20px} body{margin:0;font-size:14px;font-family:FreeSerif}p{margin:8px 0;white-space:nowrap}</style>"+''.join(f"<p dir={'ltr' if LTR else 'rtl'}>{html.escape(l)}</p>" for l in lines))
