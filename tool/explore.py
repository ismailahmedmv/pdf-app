import re, sys, time
import xml.etree.ElementTree as ET
sys.path.insert(0, 'tool')
import try_android as t
p = t.Phone('emulator-5554')
def nodes():
    p.run('rm', '-f', '/sdcard/screen.xml'); p.run('uiautomator', 'dump', '/sdcard/screen.xml')
    xml = p.run('cat', '/sdcard/screen.xml')
    try: return list(ET.fromstring(xml[xml.index('<'):]).iter('node'))
    except Exception as e: return []
def look(what):
    time.sleep(2)
    print('==', what)
    for node in nodes():
        flags = [f for f in ('focused', 'selected', 'clickable', 'focusable') if node.get(f) == 'true'] + ([] if node.get('enabled') == 'true' else ['OFF'])
        text = node.get('text') or node.get('content-desc')
        if text or 'focused' in flags or 'OFF' in flags: print('  ', repr(text), node.get('resource-id'), node.get('bounds'), flags, node.get('package').split('.')[-1])
    sys.stdout.flush()
look('as it was left')
for key in ('DPAD_DOWN', 'DPAD_DOWN', 'TAB', 'TAB', 'TAB', 'DPAD_DOWN'):
    p.run('input', 'keyevent', 'KEYCODE_' + key); look('after ' + key)
    if any(n.get('focused') == 'true' and any(m.get('text') == 'Lease.pdf' for m in n.iter('node')) for n in nodes()):
        print('Lease.pdf has the focus'); break
p.run('input', 'keyevent', 'KEYCODE_ENTER'); look('after ENTER')
time.sleep(8); look('later')
