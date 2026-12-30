import sys, time
sys.path.insert(0, 'tool')
import try_android as t
p = t.Phone('emulator-5554')
def look(what):
    time.sleep(2)
    print('==', what)
    for text, name, middle, app in p.screen():
        if text or name: print('  ', repr(text), name, middle, app.split('.')[-1])
    sys.stdout.flush()
look('as it was left')
if found := t.find(p.screen(), 'Lease.pdf'):
    x, y = map(str, found[2])
    p.run('input', 'tap', x, y); look('after a tap')
    p.run('input', 'swipe', x, y, x, y, '90'); look('after a longer tap')
    p.run('input', 'tap', x, str(int(y) - 150)); look('after a tap on the picture')
