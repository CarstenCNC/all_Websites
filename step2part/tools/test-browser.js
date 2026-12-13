// Install the optional shared QA tools first (see ../../tools/qa/README.md).
const fs = require("fs");
const path = require("path");
const assert = require("assert");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "../../tools/qa/node_modules/playwright");
const base = process.env.QA_BASE_URL || "http://127.0.0.1:4183";
const evidence = { base, testedAt: new Date().toISOString(), contacts: [], onlineIntake: [], errors: [] };
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.on("pageerror", error => evidence.errors.push(error.message));
  for (const prefix of ["/", "/en/"]) {
    await page.goto(base + prefix + "kontakt.html?maschine=cnc-dmu-75-monoblock-01&thema=cnc");
    assert.strictEqual(await page.locator("#machine-reference").inputValue(), "cnc-dmu-75-monoblock-01");
    const emailForm = page.locator("#anfrageformular");
    const submit = emailForm.locator('button[type="submit"]');
    await submit.click();
    assert.strictEqual(await page.locator("#name").evaluate(el => el.validity.valueMissing), true);
    await page.locator("#name").fill("QA Müller & Co");
    await page.locator("#email").fill("invalid");
    assert.strictEqual(await page.locator("#email").evaluate(el => el.validity.typeMismatch), true);
    await page.locator("#email").fill("qa@example.invalid");
    await page.locator("#company").fill("QA Test");
    await page.locator("#message").fill("Aluminium & Stahl\nSTEP: 5 Stück");
    const privacyLink = emailForm.getByRole("link", {
      name: prefix === "/" ? "Datenschutzhinweise zur Anfrage" : "Privacy information for your request"
    });
    assert.equal(await privacyLink.isVisible(), true);
    assert.equal(await privacyLink.getAttribute("href"), "datenschutz.html");
    // Prevent opening an external mail client; no test data is sent.
    await page.evaluate(() => document.addEventListener("click", event => {
      if (event.target.closest('a[href^="mailto:"]')) event.preventDefault();
    }, true));
    await submit.click();
    const uri = await page.locator("#mail-status a").getAttribute("href");
    const parsed = new URL(uri);
    assert.strictEqual(parsed.pathname, "office@step2part.de");
    const body = parsed.searchParams.get("body");
    for (const expected of ["QA Müller & Co", "qa@example.invalid", "DMU 75 MonoBlock", "Aluminium & Stahl\nSTEP: 5 Stück"]) assert(body.includes(expected), expected);
    assert((await page.locator("#mail-status").innerText()).match(/not been sent|noch nicht gesendet/));
    assert.equal(await page.locator("#online-inquiry").isVisible(), false);
    evidence.contacts.push({ language: prefix === "/" ? "de" : "en", required: true, invalidEmail: true, encodedBody: true, machineReference: true, truthfulStatus: true });

    // Enable intake only in this browser context and simulate the same-origin API.
    const contactRoute = base + prefix + "kontakt.html**";
    await page.route(contactRoute, async route => {
      const response = await route.fetch();
      const body = (await response.text()).replace('data-enabled="false"', 'data-enabled="true"');
      await route.fulfill({ status: response.status(), contentType: "text/html; charset=utf-8", body });
    });
    const submissions = [];
    await page.route("**/api/anfragen", async route => {
      const request = route.request();
      if (request.method() === "GET") return route.fulfill({ status: 200, json: { available: true } });
      assert.equal(request.headers()["origin"], base);
      const parsed = await new Response(request.postDataBuffer(), {
        headers: { "content-type": request.headers()["content-type"] }
      }).formData();
      const data = JSON.parse(parsed.get("request"));
      submissions.push(data.requestId);
      assert.equal(data.language, prefix === "/" ? "de" : "en");
      assert.equal(data.parts.length, 2);
      assert.equal(data.parts[0].partName, "Fixture A");
      assert.equal(data.parts[1].quantity, "6");
      assert.equal(parsed.get("model-0").name, "fixture.step");
      if (submissions.length === 1) return route.fulfill({ status: 503, json: { error: "unavailable" } });
      return route.fulfill({ status: 201, json: { reference: data.requestId } });
    });
    await page.goto(base + prefix + "kontakt.html");
    await page.locator("#online-inquiry").waitFor({ state: "visible" });
    const target = new URL(page.url());
    target.hash = "online-inquiry";
    assert.equal(await page.locator("#online-inquiry-link a").getAttribute("href"), target.href);
    await page.locator("#quote-name").fill("QA");
    await page.locator("#quote-company").fill("Example");
    await page.locator("#quote-email").fill("qa@example.invalid");
    await page.locator("#quote-description").fill("Test upload");
    const parts = page.locator("#quote-parts fieldset");
    await parts.nth(0).locator('[name="partName"]').fill("Fixture A");
    await parts.nth(0).locator('[name="quantity"]').fill("3");
    await parts.nth(0).locator('[name="model"]').setInputFiles({
      name: "fixture.step", mimeType: "application/octet-stream", buffer: Buffer.from("ISO-10303-21;\nHEADER;\nENDSEC;\nEND-ISO-10303-21;")
    });
    await page.locator("#quote-add-part").click();
    assert.equal(await parts.nth(1).locator('[name="partName"]').evaluate(element => element === document.activeElement), true);
    await parts.nth(1).locator('[name="partName"]').fill("Fixture B");
    await parts.nth(1).locator('[name="quantity"]').fill("6");
    await page.locator("#quote-add-part").click();
    await parts.nth(2).locator("[data-remove-part]").click();
    assert.equal(await parts.count(), 2);
    const quoteSubmit = page.locator('#quote-form button[type="submit"]');
    await quoteSubmit.click();
    await page.waitForFunction(() => /konnte nicht bestätigt|could not be confirmed/.test(document.querySelector("#quote-status").textContent));
    await quoteSubmit.click();
    await page.waitForFunction(() => /eingegangen|has been received/.test(document.querySelector("#quote-status").textContent));
    assert.equal(submissions[0], submissions[1]);
    assert.equal(await parts.count(), 1);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true);
    evidence.onlineIntake.push({ language: prefix === "/" ? "de" : "en", twoParts: true, upload: true, retryReference: true, mobileWidth: true });
    await page.unroute("**/api/anfragen");
    await page.unroute(contactRoute);
  }
  const noScript = await browser.newPage({ javaScriptEnabled: false });
  for (const prefix of ["/", "/en/"]) {
    const response = await noScript.goto(base + prefix + "anfrage/");
    assert.equal(response.status(), 200);
    assert.equal(new URL(noScript.url()).pathname, prefix + "kontakt.html");
    assert.equal(await noScript.locator("#anfrageformular").getAttribute("action"), "mailto:office@step2part.de");
    assert.equal(await noScript.locator("#online-inquiry").isVisible(), false);
  }
  evidence.noScriptFallback = true;
  assert.deepStrictEqual(evidence.errors, []);
  await browser.close();
  const output = process.env.QA_REPORT_PATH || path.resolve(__dirname, "../../STEP2_WEBSITE_QA/part-contact.json");
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, JSON.stringify(evidence, null, 2));
  console.log("DE/EN email drafts, multipart inquiry with simulated API and no-script fallback passed.");
})().catch(error => { console.error(error); process.exit(1); });
