# Browser test for the comment box's focus guard (src/components/Comments.astro, "Keeping the keyboard in the box").
#
# Ads load in frames that can take keyboard focus by themselves. This test serves the built site from dist/ on
# 127.0.0.1 with every outside request blocked (so no ad script, no analytics), then plays the thief itself: a frame
# that calls focus(), a script that blurs the field, a script that moves the comment section, the video player's box.
# It also checks the cases where the reader moves focus on purpose and must be left alone (Tab, a click elsewhere,
# a click inside a frame, Ctrl+K for search, the phone keyboard's Done button).
#
# Not part of `npm run build`. Run it after `npm run build` when Comments.astro changes:
#   python3 tests/browser/comment-focus-guard.py                      # a review page
#   python3 tests/browser/comment-focus-guard.py /builds/<slug>/      # any page with a comment box
# Needs Playwright for Python with Chromium. In Chromium a cross-origin frame may not take focus without a click
# (the test's cross-origin thief carries allow="focus-without-user-activation" to stand in for browsers that let it).
import sys, json, subprocess, time, os
from playwright.sync_api import sync_playwright
DIST = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'dist')
PORT = 4391
PATH = sys.argv[1] if len(sys.argv) > 1 else '/reviews/gamesir-g8-plus-division-resurgence/'
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--directory', DIST, '--bind', '127.0.0.1'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
results = []
def check(name, ok, detail=''):
    results.append((name, ok, detail)); print(('PASS ' if ok else 'FAIL ') + name + (' :: ' + detail if detail else ''))
THIEF_FRAME = """() => { const f=document.createElement('iframe'); f.id='thief'; __ATTRS__ f.style.cssText='position:fixed;right:10px;top:120px;width:300px;height:250px;border:0;background:#333;z-index:5';
  f.srcdoc='<input id=i><script>setTimeout(function(){window.focus();document.getElementById(\\'i\\').focus();},__DELAY__);<\\/script>'; document.body.appendChild(f); }"""
SAME = ""  # same-origin frame, like a "friendly" ad frame
CROSS = "f.setAttribute('sandbox','allow-scripts'); f.setAttribute('allow','focus-without-user-activation');"  # cross-origin frame in a browser that lets frames take focus
def thief(delay, kind=SAME): return THIEF_FRAME.replace('__DELAY__', str(delay)).replace('__ATTRS__', kind)
def fresh(ctx):
    pg = ctx.new_page()
    pg.route('**/*', lambda r: r.continue_() if r.request.url.startswith(f'http://127.0.0.1:{PORT}/') or r.request.url.startswith('data:') or r.request.url.startswith('about:') else r.abort())
    pg.goto(f'http://127.0.0.1:{PORT}{PATH}', wait_until='domcontentloaded')
    pg.wait_for_timeout(600)
    pg.evaluate("() => { window.__ev=[]; window.gtag=function(){ var a=[].slice.call(arguments); window.__ev.push(a[1]+':'+(a[2]&&a[2].taken_by)); }; }")
    box = pg.locator('[data-body]'); box.scroll_into_view_if_needed(); pg.wait_for_timeout(300)
    return pg, box
def active(pg): return pg.evaluate("(function(){var a=document.activeElement; return a? a.tagName+(a.id?'#'+a.id:''):'none'})()")
with sync_playwright() as p:
    b = p.chromium.launch()
    for label, ctxargs in (('desktop', dict(viewport={'width':1440,'height':900})),):
        ctx = b.new_context(**ctxargs)
        # T1 a sandboxed (cross-origin) frame takes focus while the reader types
        pg, box = fresh(ctx); box.click(); pg.keyboard.type('hello ', delay=20)
        pg.evaluate(thief(400)); pg.wait_for_timeout(900)
        a1 = active(pg); pg.keyboard.type('world', delay=20)
        v = pg.evaluate("document.querySelector('[data-body]').value"); ev = pg.evaluate("window.__ev")
        check('T1 same-origin frame takes focus mid-typing: focus comes back and typing continues', a1=='TEXTAREA#comment-body' and v=='hello world' and ev==['comment_focus_restored:frame'], f'active={a1} value={v!r} events={ev}')
        pg.close()
        pg, box = fresh(ctx); box.click(); pg.keyboard.type('hello ', delay=20)
        pg.evaluate(thief(400, CROSS)); pg.wait_for_timeout(900)
        a1 = active(pg); pg.keyboard.type('world', delay=20)
        v = pg.evaluate("document.querySelector('[data-body]').value"); ev = pg.evaluate("window.__ev")
        check('T1c cross-origin frame takes focus mid-typing: focus comes back and typing continues', a1=='TEXTAREA#comment-body' and v=='hello world' and ev==['comment_focus_restored:frame'], f'active={a1} value={v!r} events={ev}')
        pg.close()
        # T0 control: without the guard the theft really does take the keyboard away (proves the test steals focus)
        pg, box = fresh(ctx); pg.evaluate("() => { var t=document.querySelector('[data-body]'); var c=t.cloneNode(true); c.id='raw'; c.removeAttribute('data-body'); t.parentNode.appendChild(c); }")
        raw = pg.locator('#raw'); raw.click(); pg.keyboard.type('hello ', delay=20); pg.evaluate(thief(300)); pg.wait_for_timeout(800); a0 = active(pg); pg.keyboard.type('world', delay=20)
        v0 = pg.evaluate("document.querySelector('#raw').value")
        check('T0 control: an unguarded copy of the box loses the keyboard to the same frame', a0=='IFRAME#thief' and v0=='hello ', f'active={a0} value={v0!r}')
        pg.close()
        # T1b the same, with the caret in the middle of the text
        pg, box = fresh(ctx); box.click(); pg.keyboard.type('abcdef', delay=10)
        for _ in range(3): pg.keyboard.press('ArrowLeft')
        pg.evaluate(thief(300)); pg.wait_for_timeout(800); pg.keyboard.type('X', delay=10)
        v = pg.evaluate("document.querySelector('[data-body]').value")
        check('T1b caret position survives the restore', v=='abcXdef', f'value={v!r}')
        pg.close()
        # T2 a script blurs the field (focus goes to nothing)
        pg, box = fresh(ctx); box.click(); pg.keyboard.type('one ', delay=20); pg.wait_for_timeout(800)
        pg.evaluate("setTimeout(function(){document.activeElement.blur();},50)"); pg.wait_for_timeout(400)
        a = active(pg); pg.keyboard.type('two', delay=20); v = pg.evaluate("document.querySelector('[data-body]').value")
        check('T2 a script blurs the field: focus comes back', a=='TEXTAREA#comment-body' and v=='one two', f'active={a} value={v!r}')
        pg.close()
        # T3 another script moves the comment section in the page (remove and re-insert)
        pg, box = fresh(ctx); box.click(); pg.keyboard.type('one ', delay=20); pg.wait_for_timeout(800)
        pg.evaluate("setTimeout(function(){var s=document.querySelector('[data-comments]'),p=s.parentNode,n=s.nextSibling; p.removeChild(s); setTimeout(function(){p.insertBefore(s,n);},60);},50)"); pg.wait_for_timeout(700)
        a = active(pg); pg.keyboard.type('two', delay=20); v = pg.evaluate("document.querySelector('[data-body]').value")
        check('T3 the section is moved by another script: focus comes back', a=='TEXTAREA#comment-body' and v=='one two', f'active={a} value={v!r}')
        pg.close()
        # T4 Tab moves on to the Post button and stays there
        pg, box = fresh(ctx); box.click(); pg.keyboard.type('x', delay=20); pg.keyboard.press('Tab'); pg.wait_for_timeout(1200)
        a = pg.evaluate("document.activeElement.hasAttribute('data-submit')")
        check('T4 Tab leaves the field and is not pulled back', a is True, f'on submit button={a}')
        pg.close()
        # T4b Shift+Tab from the comment goes back to the name field
        pg, box = fresh(ctx); box.click(); pg.keyboard.press('Shift+Tab'); pg.wait_for_timeout(900)
        a = active(pg); check('T4b Shift+Tab goes to the name field', a=='INPUT#comment-name', a); pg.close()
        # T5 the reader clicks somewhere else on the page
        pg, box = fresh(ctx); box.click(); pg.keyboard.type('x', delay=20); pg.wait_for_timeout(900)
        pg.locator('#comments-title').click(); pg.wait_for_timeout(900)
        a = active(pg); check('T5 a click elsewhere leaves the field and is not pulled back', a=='BODY', a); pg.close()
        # T6 the reader clicks inside a frame (pointer over it, not typing): left alone
        pg, box = fresh(ctx); box.click(); pg.keyboard.type('x', delay=20)
        pg.evaluate("""() => { const f=document.createElement('iframe'); f.id='video'; f.style.cssText='position:fixed;right:10px;top:120px;width:300px;height:250px;border:0;background:#333;z-index:5'; f.srcdoc='<input id=i style=\"width:200px;height:60px\">'; document.body.appendChild(f); }""")
        pg.wait_for_timeout(2000)
        fb = pg.locator('#video').bounding_box(); pg.mouse.move(fb['x']+60, fb['y']+30); pg.wait_for_timeout(200); pg.mouse.click(fb['x']+60, fb['y']+30); pg.wait_for_timeout(1000)
        a = active(pg); check('T6 a real click inside a frame is left alone', a=='IFRAME#video', a); pg.close()
        # T7 focus taken again within a second of being put back: we let go
        pg, box = fresh(ctx); box.click(); pg.keyboard.type('x', delay=20)
        pg.evaluate("""() => { const f=document.createElement('iframe'); f.id='thief'; f.style.cssText='position:fixed;right:10px;top:120px;width:300px;height:250px;border:0'; f.srcdoc='<input id=i><input id=j><script>var n=0;var h=setInterval(function(){window.focus();document.getElementById(n%2?\\'i\\':\\'j\\').focus(); if(++n>12)clearInterval(h);},150);<\\/script>'; document.body.appendChild(f); }""")
        pg.wait_for_timeout(2600); a = active(pg); ev = pg.evaluate("window.__ev")
        check('T7 a frame that keeps grabbing focus wins after one restore (no tug of war)', a=='IFRAME#thief' and len(ev)==1, f'active={a} restores={ev}'); pg.close()
        # T8 focus taken by the ad script's own box in the page (not a frame)
        pg, box = fresh(ctx); box.click(); pg.keyboard.type('one ', delay=20); pg.wait_for_timeout(800)
        pg.evaluate("""() => { const d=document.createElement('div'); d.className='universalPlayer__bottom'; d.style.cssText='position:fixed;right:10px;bottom:10px;width:300px;height:170px;background:#222'; const btn=document.createElement('button'); btn.textContent='play'; d.appendChild(btn); document.body.appendChild(d); setTimeout(function(){btn.focus();},80); }""")
        pg.wait_for_timeout(500); a = active(pg); pg.keyboard.type('two', delay=20); v = pg.evaluate("document.querySelector('[data-body]').value")
        check('T8 the video player box takes focus: focus comes back', a=='TEXTAREA#comment-body' and v=='one two', f'active={a} value={v!r}'); pg.close()
        # T9 focus moved by a script to an ordinary control of ours (say a link): left alone
        pg, box = fresh(ctx); box.click(); pg.keyboard.type('x', delay=20); pg.wait_for_timeout(900)
        pg.evaluate("setTimeout(function(){document.querySelector('header a, nav a, a').focus();},50)"); pg.wait_for_timeout(600)
        a = active(pg); check('T9 focus moved to another control on the page is left alone', a.startswith('A'), a); pg.close()
        # T10 the search box opens over the page (Ctrl+K): focus stays in the search box
        pg, box = fresh(ctx); box.click(); pg.keyboard.type('x', delay=20); pg.wait_for_timeout(900)
        pg.keyboard.press('Control+k'); pg.wait_for_timeout(900); a = active(pg)
        check('T10 Ctrl+K opens search and keeps focus there', a=='INPUT#search-input', a); pg.close()
        # T11 name field: frame theft restored too
        pg, box = fresh(ctx); nm = pg.locator('#comment-name'); nm.click(); pg.keyboard.type('Ja', delay=20)
        pg.evaluate(thief(300)); pg.wait_for_timeout(800); pg.keyboard.type('son', delay=20)
        v = pg.evaluate("document.querySelector('#comment-name').value"); check('T11 the name field is guarded too', v=='Jason', repr(v)); pg.close()
        # T12 switching to another tab and back does nothing odd
        pg, box = fresh(ctx); box.click(); pg.keyboard.type('x', delay=20); other = ctx.new_page(); other.goto('about:blank'); other.wait_for_timeout(500); other.close(); pg.bring_to_front(); pg.wait_for_timeout(500)
        a = active(pg); ev = pg.evaluate("window.__ev"); check('T12 switching tabs and back: still in the field, no restore fired', a=='TEXTAREA#comment-body' and ev==[], f'{a} restores={ev}'); pg.close()
        ctx.close()
    # phone: the keyboard's Done button (focus to nothing with no events) must not be undone; a frame theft is
    ph = b.new_context(**p.devices['iPhone 13'])
    pg, box = fresh(ph); box.tap(); pg.keyboard.type('x', delay=20); pg.wait_for_timeout(900)
    pg.evaluate("document.activeElement.blur()"); pg.wait_for_timeout(600); a = active(pg)
    check('P1 phone: focus dropped to nothing (keyboard Done) is left alone', a=='BODY', a); pg.close()
    pg, box = fresh(ph); box.tap(); pg.keyboard.type('one ', delay=20)
    pg.evaluate(thief(300)); pg.wait_for_timeout(900); a = active(pg)
    check('P2 phone: a frame taking focus is undone', a=='TEXTAREA#comment-body', a); pg.close()
    ph.close(); b.close()
srv.terminate()
bad=[r for r in results if not r[1]]
print(f'\n{len(results)-len(bad)} of {len(results)} passed')
sys.exit(1 if bad else 0)
