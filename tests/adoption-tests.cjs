/* Fresh development adoption checks; test dependencies are never loaded by the page.
   PV_TEST_CHROMIUM selects installed Chrome. QA_DIR selects ignored visual artifacts. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const root = path.resolve(__dirname,'..'), collection = path.dirname(root);
const qa = process.env.QA_DIR || path.join(collection,'.verification','present-value-dev');
fs.mkdirSync(qa,{recursive:true});
let checks = 0;
function ok(value,message) { assert.ok(value,message); checks++; }
const mime = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png'};
const server = http.createServer((req,res) => {
  const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if (pathname === '/favicon.ico') { res.writeHead(204); res.end(); return; }
  const target = path.resolve(collection,'.'+pathname);
  if (!target.startsWith(collection+path.sep)) { res.writeHead(403); res.end(); return; }
  fs.readFile(target,(error,bytes) => {
    res.writeHead(error ? 404 : 200,{'Content-Type':mime[path.extname(target)] || 'application/octet-stream'});
    res.end(error ? 'Not found' : bytes);
  });
});
(async () => {
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  let browser;
  try {
    browser = await chromium.launch({headless:true,executablePath:process.env.PV_TEST_CHROMIUM || undefined});
    const context = await browser.newContext({viewport:{width:1280,height:900},acceptDownloads:true});
    const errors = [];
    context.on('page',page => {
      page.on('pageerror',error => errors.push(error.message));
      page.on('requestfailed',request => errors.push(request.url()+': '+request.failure().errorText));
      page.on('response',response => { if (response.status() >= 400) errors.push(response.status()+' '+response.url()); });
    });
    const page = await context.newPage();
    const httpRoot = 'http://127.0.0.1:'+server.address().port+'/';
    async function tabTo(selector) {
      for (let i=0;i<100;i++) {
        if (await page.locator(selector).evaluate(e => e === document.activeElement)) return;
        await page.keyboard.press('Tab');
      }
      throw new Error('Keyboard could not reach '+selector);
    }
    for (const [label,url] of [['file',pathToFileURL(path.join(root,'index.html')).href],['HTTP',httpRoot+encodeURIComponent(path.basename(root))+'/index.html']]) {
      await page.goto(url);
      ok(await page.locator('#net').textContent() === '$486.85',label+': initial net');
      ok(!await page.locator('.sensitivity-panel').evaluate(e => e.open),label+': sensitivity initially collapsed');
      await page.keyboard.press('Tab');
      ok(await page.locator('.skip-link').evaluate(e => e === document.activeElement),label+': skip link first');
      await page.keyboard.press('Enter');
      ok(await page.locator('#main').evaluate(e => e === document.activeElement),label+': skip navigation');
      await tabTo('[data-prompt="earlier"]'); await page.keyboard.press('Enter');
      ok(await page.locator('#rate-number').evaluate(e => e === document.activeElement),label+': prompt load focus');
      await tabTo('#year-p1'); await page.keyboard.press('Control+A'); await page.keyboard.type('4'); await page.keyboard.press('Tab');
      await tabTo('#check-prompt'); await page.keyboard.press('Enter');
      ok((await page.locator('#prompt-feedback').textContent()).startsWith('Done.'),label+': keyboard completes prompt');
      await page.locator('#save-comparison').click();
      await page.locator('#year-p1').fill('3'); await page.locator('#year-p1').press('Tab');
      const validNet = await page.locator('#net').textContent();
      let downloads = 0; page.on('download',() => downloads++);
      await page.evaluate(() => { window.print=() => { document.body.dataset.printed='yes'; }; });
      for (const action of ['undo','save-comparison','restore-comparison','export','print']) {
        await page.locator('#amount-p1').fill(''); await page.locator('#'+action).click();
        ok(await page.locator('#amount-p1').evaluate(e => e === document.activeElement),label+': '+action+' focuses invalid draft');
        ok(await page.locator('#net').textContent() === validNet,label+': '+action+' preserves model');
      }
      ok(downloads === 0 && !await page.locator('body').getAttribute('data-printed'),label+': invalid export/print blocked');
      await page.locator('#amount-p1').fill('1000'); await page.locator('#amount-p1').press('Tab');
      await page.locator('#undo').click(); await page.locator('#amount-p1').fill(''); await page.locator('#redo').click();
      ok(await page.locator('#amount-p1').evaluate(e => e === document.activeElement),label+': invalid redo blocked');
      await page.locator('#reset').click();
      await page.locator('#amount-p2').focus(); await page.keyboard.press('Control+A');
      await page.keyboard.type('2500'); await page.keyboard.press('Tab');
      await page.locator('#undo').click();
      ok(await page.locator('#amount-p2').inputValue() === '1000',label+': one continuous edit is one undo');
      await page.locator('#redo').click();
      ok(await page.locator('#amount-p2').inputValue() === '2500',label+': grouped redo');
      await page.locator('[data-prompt="cancel"]').click(); await page.locator('#year-p2').fill('2');
      await page.locator('#check-prompt').click(); await page.locator('#undo').click();
      ok(!(await page.locator('#prompt-feedback').textContent()).startsWith('Done.'),label+': undo clears completion');
      await page.locator('#redo').click();
      ok(!(await page.locator('#prompt-feedback').textContent()).startsWith('Done.'),label+': redo requires rechecking');
      await page.locator('#reset').click();
      await page.locator('#save-comparison').click(); await page.locator('#rate-number').fill('12.3');
      await page.locator('.sensitivity-panel summary').click();
      const M = require('../js/model.js'), expected = M.calculate({...M.initial(),rate:12.3}).net;
      ok((await page.locator('#sensitivity-body tr').filter({hasText:'12.3%'}).innerText()).includes(expected.toFixed(2)),label+': exact sensitivity table');
      const ids = await page.locator('[id]').evaluateAll(nodes => nodes.map(n => n.id));
      ok(ids.length === new Set(ids).size,label+': dynamic IDs unique');
      for (const width of [1280,320]) {
        await page.setViewportSize({width,height:900});
        await page.screenshot({path:path.join(qa,label+'-'+width+'-expanded.png'),fullPage:true});
        ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),label+': expanded reflow '+width);
      }
      await page.setViewportSize({width:1280,height:900});
      await page.emulateMedia({media:'print'});
      ok(await page.locator('.reflection').isVisible(),label+': reflection printed');
      ok(!await page.locator('.experiment-toolbar').isVisible(),label+': interactive toolbar hidden in print');
      ok(await page.locator('#payments-body th .print-only').count() === 4,label+': printed payment identities');
      ok(!await page.locator('#amount-p1').isVisible() && !await page.locator('#year-p1').isVisible(),label+': print uses text instead of overflowing input widgets');
      ok(await page.locator('[data-print-year="p2"]').isVisible() && await page.locator('[data-print-year="p2"]').textContent() === '1',label+': printed year stays in its own column');
      await page.screenshot({path:path.join(qa,label+'-print.png'),fullPage:true});
      await page.pdf({path:path.join(qa,label+'-worksheet.pdf'),format:'Letter',printBackground:true,margin:{top:'0.35in',bottom:'0.35in',left:'0.35in',right:'0.35in'}});
      await page.emulateMedia({media:'screen',reducedMotion:'reduce'});
      ok(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches),label+': reduced motion');
      await page.reload();
      ok(!await page.locator('#comparison').isVisible() && !await page.locator('#undo').isEnabled(),label+': comparison/history do not persist');
    }
    // Exercise the history limit through distinct user actions, rather than inspecting private arrays.
    await page.locator('[data-prompt="earlier"]').click();
    for (let i=0;i<101;i++) await page.locator(i%2 ? '#later' : '#earlier').click();
    let undos = 0;
    while (await page.locator('#undo').isEnabled() && undos < 102) { await page.locator('#undo').click(); undos++; }
    ok(undos === 100,'History retains exactly 100 model edits');
    const games = fs.readdirSync(collection).filter(name => fs.existsSync(path.join(collection,name,'index.html')));
    ok(games.length === 7,'Seven activity pages');
    for (const game of games) for (const width of [1280,640,375,320]) {
      await page.setViewportSize({width,height:900});
      await page.goto(httpRoot+encodeURIComponent(game)+'/index.html');
      ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),game+': reflow '+width);
      ok(await page.locator('img').evaluateAll(images => images.every(img => img.complete && img.naturalWidth > 0)),game+': images '+width);
      await page.keyboard.press('Tab');
      ok(await page.locator('.skip-link').evaluate(e => e === document.activeElement && getComputedStyle(e).outlineStyle !== 'none'),game+': visible skip focus '+width);
      await page.keyboard.press('Enter');
      ok(await page.locator('#main').evaluate(e => e === document.activeElement),game+': main focus '+width);
    }
    ok(errors.length === 0,'No browser/resource errors: '+errors.join(', '));
    console.log(checks+' development acceptance checks, 0 failures (Chrome '+browser.version()+'). Artifacts: '+qa);
  } finally { if (browser) await browser.close(); await new Promise(resolve => server.close(resolve)); }
})().catch(error => { console.error(error); process.exitCode=1; });
