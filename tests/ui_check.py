"""画面の確認。実行: python3 tests/ui_check.py [画像の保存先]
エラーがないこと、見切れないこと、14冊を最後まで遊べることを見る。"""
import functools, http.server, json, os, subprocess, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../app/src/main/assets")
OUT = sys.argv[1] if len(sys.argv) > 1 else None
CASES = json.loads(subprocess.check_output(["node", "-e", "console.log(JSON.stringify(require('./cases.js').CASES))"], cwd=ROOT))
PLAIN = __import__("re").compile(r"\{([^|{}]+)\|[^{}]+\}")

class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.environ.get("CHROME"))
    for name, w, h in [("phone", 360, 740), ("portrait", 800, 1232), ("landscape", 1280, 752)]:
        pg = b.new_context(viewport={"width": w, "height": h}, has_touch=True).new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" and "favicon" not in m.location.get("url", "") else None)
        pg.clock.install()

        def look(tag, fit=False):
            over = pg.evaluate("""() => [...document.querySelectorAll('main *')].filter(e => e.getClientRects().length && !e.closest('svg') && (e.getBoundingClientRect().right > innerWidth + 1 || e.getBoundingClientRect().left < -1 || (e.matches('button') && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1)))).map(e => e.outerHTML.slice(0, 90))""")
            assert not over, (name, tag, over)
            assert pg.evaluate("document.documentElement.scrollWidth <= innerWidth"), (name, tag)
            bare = pg.evaluate("() => [...document.querySelectorAll('main *')].filter(e => e.getClientRects().length && !e.closest('svg,ruby') && [...e.childNodes].some(t => t.nodeType === 3 && /[\u4e00-\u9fff]/.test(t.data))).map(e => e.outerHTML.slice(0, 90))")
            assert not bare, (name, tag, "ふりがながない", bare)
            if fit: assert pg.evaluate("document.documentElement.scrollHeight <= innerHeight"), (name, tag, "1画面に収まらない", pg.evaluate("document.documentElement.scrollHeight"))
            if OUT: pg.screenshot(path=f"{OUT}/{name}_{tag}.png", full_page=True)
        def pick(list_, right):
            """正解、または不正解を1つ選ぶ"""
            texts = [PLAIN.sub(r"\1", a[0]) for a in list_ if (len(a) == 1) == right]
            for t in texts:
                n = pg.evaluate("t => [...document.querySelectorAll('.pick button')].findIndex(b => { const c = b.cloneNode(true); c.querySelectorAll('rt').forEach(e => e.remove()); return c.textContent === t; })", t)
                assert n >= 0, t
                pg.locator(".pick button").nth(n).click()
                if not right: assert pg.locator(".say").count() == 1

        pg.goto(f"http://127.0.0.1:{srv.server_port}/index.html"); look("home")
        for i, c in enumerate(CASES):
            t = c["id"]; pg.click(f'[data-c="{i}"]'); look(f"{t}_0", True)
            pg.click("#up"); assert "いつもどおり" in pg.inner_text("#panel"); pg.click("#ok")
            ys = {pg.locator("#up").bounding_box()["y"]}
            for n in range(c["from"]):  # 変わり始める前
                pg.click("#turn"); old = pg.inner_html("#stage"); pg.clock.run_for(4000); assert pg.inner_html("#stage") == old
                look(f"{t}_p{n}", True); ys.add(pg.locator("#up").bounding_box()["y"])
            for n in range(1, 6):
                pg.click("#turn"); old = pg.inner_html("#stage"); pg.clock.run_for(2400); assert pg.inner_html("#stage") == old
                pg.clock.run_for(200); assert pg.inner_html("#stage") != old; look(f"{t}_{n}", True)
                ys.add(pg.locator("#up").bounding_box()["y"])
                if n == 1: pg.click("#up"); assert "おや" in pg.inner_text("#panel"); look(f"{t}_early"); pg.click("#ok")
            assert len(ys) == 1, (name, t, "ボタンの位置が動く", ys)
            pg.click("#turn"); look(f"{t}_missed"); pg.click("#rewind"); pg.clock.run_for(2600)
            pg.click("#up"); pg.clock.run_for(10100); assert pg.locator(".spot.hint").count() == 3; look(f"{t}_look")
            for k in range(3): pg.locator(f'.spot[data-i="{k}"] circle').click()
            look(f"{t}_found"); pg.click("#next")
            pick(c["times"], False); look(f"{t}_time"); pick(c["times"], True)
            pick(c["acts"], False); look(f"{t}_act"); pick(c["acts"], True)
            look(f"{t}_done"); pg.click("#more")
            for n in range(12 - (c["from"] + 3)): assert pg.locator("#up").count() == 0; pg.click("#turn")
            assert "おしまい" in pg.inner_text(".leaf") and pg.inner_text("#turn") == "とじる"; pg.click("#turn")
            assert pg.is_visible("#home")
        # 戻るボタン。読んでいる途中で戻っても、後から絵が変わらない
        pg.click('[data-c="0"]'); pg.click("#turn"); assert pg.evaluate("appBack()") is True and pg.is_visible("#home"); pg.clock.run_for(5000)
        assert pg.evaluate("appBack()") is False
        assert not errs, (name, errs)
        print(name, "OK")
    b.close()
