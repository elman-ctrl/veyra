import os
from playwright.sync_api import sync_playwright
base = "http://127.0.0.1:" + os.getenv("PORT", "8191")

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROME"))
    for w in (1440,390,320):
        page = browser.new_page(viewport={"width":w,"height":920})
        page.set_default_timeout(3000)
        page.goto(base)
        page.wait_for_selector('body[data-ready="true"]')
        page.evaluate("Promise.all(document.getAnimations().map(a=>a.finished))")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert page.inner_text("#price")=="$4,150"
        if os.getenv("CAPTURE") and w!=320:
            page.screenshot(path=f"template/previews/store-{w}.png",full_page=True)
        page.click("#next")
        page.click(".hero .gold")
        assert page.inner_text("#price")=="$2,800"
        page.get_by_label("Rose gold",exact=True).click()
        page.get_by_label("Bordeaux",exact=True).click()
        page.get_by_label("Espresso leather",exact=True).click()
        assert page.inner_text("#price")=="$3,570"
        if os.getenv("CAPTURE") and w==1440:
            page.locator("#atelier").screenshot(path="template/previews/atelier.png")
        page.click("#add")
        page.click('[data-step="1"]')
        assert "$7,140" in page.inner_text("dialog")
        page.reload()
        page.wait_for_selector('body[data-ready="true"]')
        assert page.inner_text("#count")=="2"
        page.click("#bag")
        page.click('[data-step="-1"]')
        page.click("#order")
        assert page.inner_text("#count")=="0"
        page.goto(base+"/?design=231#atelier")
        page.wait_for_selector('body[data-ready="true"]')
        assert page.inner_text("#price")=="$3,570"
        assert "Bordeaux" in page.locator("#preview svg").get_attribute("aria-label")
        if w == 1440:
            for m, case in enumerate([900, 0, 650]):
                for d in range(4):
                    for b, strap in enumerate([450, 120, 0]):
                        for group, choice in enumerate([m,d,b]):
                            page.locator(f"#group{group} button").nth(choice).click()
                        assert page.inner_text("#price") == f"${2800+case+strap:,}"
                        assert page.locator("#preview svg").count() == 1
        print(w,"passed")
        page.close()
    browser.close()
