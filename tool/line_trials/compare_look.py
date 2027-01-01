import os,sys
from bidi import get_display
R=lambda s:get_display(s,base_dir='R'); L=lambda s:get_display(s,base_dir='L')
W=open(os.environ['TRIAL']+'/lines.txt').read().split('\n')[:-1]
T=str.maketrans('()[]«»','((((((')
key=lambda s:''.join(sorted(s.replace(' ','').translate(T)))
LTR=len(sys.argv)>2 and sys.argv[2]=='ltr'
if LTR: R,L=L,R
for n in 'bo':
    F=open(os.environ['TRIAL']+f'/{n}.found').read().split('\n')
    i=j=0; bad=[];amb=ltr=split=0
    while i<len(W):
        if j<len(F) and key(F[j])==key(W[i]):
            f=F[j]
            if f==W[i]: pass
            elif R(f)==R(W[i]): amb+=1
            elif L(f)==R(W[i]): ltr+=1
            else: bad.append((i+1,W[i],f,R(W[i]),R(f)))
            i+=1;j+=1;continue
        # resync
        split+=1; print(n,'SPLIT',i+1,W[i],'|',F[j:j+3])
        i+=1
        while j<len(F) and i<len(W) and key(F[j])!=key(W[i]):
            j+=1
    print(n,'lines',len(W),'split',split,'other text, same look',amb,'as an English line, same look',ltr,'wrong',len(bad))
    for b in bad[:int(sys.argv[1])]: print('  ',*b,sep='\n     ')
