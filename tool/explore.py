import sys
sys.path.insert(0, 'tool')
import try_android as t
p = t.Phone('emulator-5554')
for n in p.nodes():
    if n.get('text') or n.get('content-desc') or n.get('focused') == 'true': print(repr(n.get('text') or n.get('content-desc')), n.get('resource-id'), n.get('bounds'), n.get('focused'), n.get('class'))
