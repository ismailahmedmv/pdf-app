import random,sys
random.seed(int(sys.argv[1])); N=int(sys.argv[2]); mode=sys.argv[3]
d=random.randint
dv='މުސާރަ ރުފިޔާ އޮފީސް ތާރީޚް ނަންބަރު މާލެ ބަނދަރު އެވެ ގައި އަދި ފައިލް އަހަރު މިނިސްޓްރީ ޖުމްލަ'.split()
ar='تاريخ رقم مكتب مدينة إلى كتاب يوم'.split()
he='תאריך מספר משרד עיר ספר יום'.split()
en='USD MVR IUL GST Reef Pvt Ltd'.split()
lo='Agreement Registration Trading Company December invoice Ministry'.split()
AI=str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩')
R=random.choice
base=[lambda:f"+960 {d(300,999)}-{d(1000,9999)}",lambda:f"+960{d(3000000,9999999)}",lambda:f"№ {d(1,99)}",lambda:f"№{d(1,99)}",lambda:f"# {d(1,99)}",
 lambda:f"{d(1,500)}/{d(2000,2030)}-{d(1,99)}",lambda:f"{d(1,99)}-{d(1,99)}/{d(2000,2030)}/{d(1,20)}",lambda:f"{d(1,99)}%-{d(1,99)}%",lambda:f"{d(1,99)}% - {d(1,99)}%",
 lambda:f"${d(1,99)}-${d(1,99)}",lambda:f"MVR {d(1,9)},{d(100,999)}.{d(10,99)}",lambda:f"MVR{d(1,999)}",lambda:f"{d(1,9)},{d(100,999)}.{d(10,99)}/-",
 lambda:f"{d(1,23):02}:{d(10,59)}-{d(1,23):02}:{d(10,59)}",lambda:f"{d(1,23):02}:{d(10,59)}",lambda:f"{d(1,99)} & {d(1,99)}",lambda:f"“{d(1,99)}”",
 lambda:f"“{R(W)}”",lambda:f"{d(1,99)}°C",lambda:f"{d(2000,2030)}/{d(1,12):02}/{d(1,28):02}",lambda:f"{d(1,99)}.{d(1,99)}.{d(1,9)}",lambda:f"{d(1,99)}*{d(1,99)}",
 lambda:f"{d(1,99)}={d(1,99)}",lambda:f"{d(1,99)}؟",lambda:f"{R(W)}،",lambda:f"{R(W)}:",lambda:f"{R(W)}.",lambda:f"{d(1,99)}،",lambda:f"{d(1,99)}m²",lambda:f"{d(1,99)} m²",
 lambda:f"•",lambda:f"–",lambda:f"{d(2000,2030)}–{d(2000,2030)}",lambda:f"{d(1,99)}'",lambda:f"±{d(1,9)}%",lambda:f"~{d(1,9)}",lambda:f"{d(1,99)}+",lambda:f"{d(100,999)} {d(100,999)}"]
aid=[lambda:f"{d(2000,2030)}-{d(1,12):02}-{d(1,28):02}".translate(AI),lambda:f"{d(1,99)}/{d(1,12)}".translate(AI),lambda:f"{d(1,99)}%".translate(AI),lambda:f"{d(1,99)}.{d(1,99)}".translate(AI),lambda:f"{d(1,99)}".translate(AI),lambda:f"${d(1,99)}".translate(AI)]
refs=[lambda:f"{d(1,500)}-{R(['HR','A','PRO'])}/{d(1,500)}/{d(2000,2030)}/{d(1,20)}",lambda:f"{R(['HR','A','PRO'])}/{d(1,500)}/{d(2000,2030)}",lambda:f"{R(['HR','A','PRO'])}-{d(1,500)}/{d(2000,2030)}",lambda:f"A{d(100000,999999)}",lambda:f"{d(1,9)}-{R('ABC')}",lambda:f"{d(100,999)}GST{d(100,999)}"]
iul=[lambda:f"(IUL){d(1,500)}-{R(['HR','A'])}/{d(1,500)}/{d(2000,2030)}/{d(1,20)}",lambda:f"({R(['HR','IUL'])}){d(1,500)}/{d(2000,2030)}"]
br=[lambda:f"({R(W)})",lambda:f"({R(W)} {R(W)})",lambda:f"({d(1,99)})",lambda:f"({R(en)})",lambda:f"({R(W)} {d(1,99)})",lambda:f"({d(1,99)}%)",lambda:f"({d(960,999)})"]
start=['1.','1)','(1)','•','–','1-','12.1','2.','3.1.2','*','(a)','a)','A.']
for i in range(N):
    global_W=random.choices([dv,ar,he],[6,2,1])[0]; W=global_W
    p=[]
    if mode=='rtl':
        for _ in range(d(2,5)):
            r=random.random()
            p.append(R(W) if r<.5 else R(base)() if r<.85 else R(en))
        if not any(x in W for x in p): p.insert(0,R(W))
        if random.random()<.3: p.insert(0,R(start))
        D='R'
    elif mode=='aid':
        for _ in range(d(2,4)): p.append(R(W) if random.random()<.55 else R(aid+base[:6])())
        if not any(x in W for x in p): p.insert(0,R(W))
        D='R'
    elif mode=='ref':
        for _ in range(d(2,4)): p.append(R(W) if random.random()<.6 else R(refs)())
        if not any(x in W for x in p): p.insert(0,R(W))
        D='R'
    elif mode=='iul':
        for _ in range(d(1,3)): p.append(R(W))
        p.insert(d(0,len(p)),R(iul)()); D='R'
    elif mode=='ltrend':   # English line, ends in whatever comes
        p=[R(lo) for _ in range(d(2,3))]
        q=[R(br)() if random.random()<.5 else R([lambda:R(W)]+base)() for _ in range(d(1,3))]
        if not any(any(x in y for x in W) for y in q): q.insert(0,f"({R(W)})")
        p+=q
        if random.random()<.3: p.insert(0,R(start))
        D='L'
    elif mode=='name':   # Name (dhivehi) number
        p=[R(lo) for _ in range(d(2,3))]+[R([f"({R(W)})",f"({R(W)}):",f"({R(W)} {R(W)})"]),R(base[:16])()]
        D='L'
    elif mode=='cells':
        k=[R(W) if random.random()<.5 else R([lambda:f"{d(1,9)},{d(100,999)}.{d(10,99)}",lambda:f"{d(1,99)}",lambda:f"{d(2000,2030)}-{d(1,12):02}-{d(1,28):02}"])() for _ in range(d(3,5))]
        if not any(x in W for x in k): k.insert(0,R(W))
        print('R|'+('\u00a0'*d(1,3)*2).join(k)); continue
    elif mode=='minor':  # RTL paragraph with most letters English
        p=[R(W)]+[R(lo) if random.random()<.5 else R(base)() for _ in range(d(2,4))]+[R(lo),R(lo)]; random.shuffle(p); D='R'
    elif mode=='minorL':  # LTR paragraph with most letters Dhivehi
        p=[R(W),R(W),R(W)]+[R(en) if random.random()<.3 else R(base)() for _ in range(d(1,4))]; random.shuffle(p); D='L'
    print(D+'|'+' '.join(p))
