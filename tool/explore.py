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
    from subprocess import run
    small = run(['convert', '-', '-resize', '25%', '-colors', '16', 'png:-'], input=png, capture_output=True).stdout or png[:0]
    print('PNG', what.replace(' ', '_'), base64.b64encode(small).decode())
    sys.stdout.flush()
look('as it was left')
p.run('input', 'keyevent', 'KEYCODE_BACK'); look('after back')
p.tap(p.wait_for('android:id/title', elsewhere=True, patience=10)); look('after tap')
p.run('input', 'keyevent', 'KEYCODE_MOVE_END'); look('after end')
p.run('input', 'keyevent', *['KEYCODE_DEL'] * 30); look('after delete')
p.run('input', 'text', 'Lease'); look('after text')
