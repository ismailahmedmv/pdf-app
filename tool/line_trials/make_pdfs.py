import html,json,subprocess,sys,os
# lines: file with "R|text" or "L|text"
os.chdir(os.environ['TRIAL'])
L=[l.rstrip('\n').split('|',1) for l in open(sys.argv[1],encoding='utf-8') if l.strip()]
font=sys.argv[2] if len(sys.argv)>2 else 'FreeSerif'
json.dump(L,open('lines.json','w'))
h=38*len(L)+60
open('page.html','w').write(f"<meta charset=utf-8><style>@page{{size:1100px {h}px;margin:20px}} body{{margin:0;font-size:14px;font-family:'{font}'}}p{{margin:8px 0;white-space:pre;height:22px;line-height:22px}}</style>"+''.join(f"<p dir={'ltr' if d=='L' else 'rtl'} style='padding:0 {(i*37)%191}px'>{html.escape(t)}</p>" for i,(d,t) in enumerate(L)))
subprocess.run('timeout 100 $CHROME --headless --no-sandbox --disable-gpu --no-pdf-header-footer --print-to-pdf=browser.pdf file://$PWD/page.html >/dev/null 2>&1; timeout 150 soffice -env:UserInstallation=file://$PWD/home --headless --convert-to pdf:writer_web_pdf_Export --outdir office page.html >/dev/null 2>&1',shell=True)
