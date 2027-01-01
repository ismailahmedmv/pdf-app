import json,os,sys
from bidi import get_display
D=lambda s,r:get_display(s,base_dir='R' if r else 'L')
M=os.environ['TRIAL']+'/'
W=json.load(open(M+'lines.json'))
quiet='-q' in sys.argv
def rows(n,v):
    F=json.load(open(f'{M}{n}.{v}.json')); out={}
    # by y: cluster
    T=str.maketrans('()[]{}«»<>“”‘’‹›','((((((((((((((((')
    key=lambda s:''.join(sorted(s.replace(' ','').replace('\u00a0','').translate(T)))
    j=0; got=[]
    for d,t in W:
        k=key(t); parts=[]
        jj=j; acc=''
        while jj<len(F) and len(acc)<len(k):
            parts.append(F[jj]); acc=''.join(sorted(acc+key(F[jj]['t']))); jj+=1
            if acc==k: break
        if acc==k: got.append(parts); j=jj
        else:
            # resync: find first later F that matches start of the next lines
            got.append(None if not parts else [dict(parts[0],miss=1)])
            j+=1
    return got
norm=lambda s:' '.join(s.split())
tot={}
for n in 'bo':
    N,O=rows(n,'new'),rows(n,'old')
    for i,(d,t) in enumerate(W):
        want=norm(D(t,d=='R'))
        def st(p):
            if p is None: return 'NONE',''
            if p[0].get('miss'): return 'MISS',p[0]['t']
            if len(p)>1: return 'SPLIT',' ¦ '.join(x['t'] for x in p)
            x=p[0]; look=norm(D(x['t'],x['r']))
            s='ok' if look==want else 'WRONG'
            if norm(x['t'])!=norm(t): s+=' text'
            if x['r']!=(d=='R'): s+=' dir'
            return s,x['t']+'   ⇒look '+look
        a,b=st(N[i]),st(O[i])
        tot[(n,a[0],b[0])]=tot.get((n,a[0],b[0]),0)+1
        flag=a[0]!='ok'
        if '-w' in sys.argv: flag=a[0].startswith('WRONG') or (a[0]!='ok' and b[0]=='ok') or ('dir' in a[0] and 'dir' not in b[0])
        if not quiet and flag:
            esc=lambda s:s
            print(f'{n}{i+1} {d} new={a[0]} old={b[0]}\n   written {t}\n   looks   {want}\n   new     {a[1]}\n   old     {b[1]}')
for k,v in sorted(tot.items()): print(k,v)
