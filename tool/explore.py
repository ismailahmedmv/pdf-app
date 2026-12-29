import base64, subprocess, sys, time
sys.path.insert(0, 'tool')
import try_android as t
p = t.Phone('emulator-5554')
def look(what):
    time.sleep(2)
    print('==', what)
    for text, name, middle, app in p.screen():
        if text or name: print('  ', repr(text), name, middle)
    png = subprocess.run([*p.start, 'exec-out', 'screencap', '-p'], capture_output=True).stdout
    if what in ('as it was left', 'after back', 'after text'):
        code = base64.b64encode(png).decode()
        for at in range(0, len(code), 4000): print('PNG', what.replace(' ', '_'), code[at:at + 4000])
    sys.stdout.flush()
look('as it was left')
p.run('input', 'keyevent', 'KEYCODE_BACK'); look('after back')
p.tap(p.wait_for('android:id/title', elsewhere=True, patience=10)); look('after tap')
p.run('input', 'keyevent', 'KEYCODE_MOVE_END'); look('after end')
p.run('input', 'keyevent', *['KEYCODE_DEL'] * 30); look('after delete')
p.run('input', 'text', 'Lease'); look('after text')
