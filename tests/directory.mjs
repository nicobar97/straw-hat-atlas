import assert from 'node:assert/strict'
import { chromium, webkit } from 'playwright'

const base = process.env.ATLAS_URL || 'http://127.0.0.1:4187/'
for (const engine of [chromium, webkit]) {
  const browser = await engine.launch(engine === chromium ? { args: ['--disable-webgl'] } : {})
  try {
    const page = await browser.newPage({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce' })
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.goto(base)
    await page.waitForSelector('#stop:not(:empty)')
    const press = (key) => page.keyboard.press(key)
    const query = page.locator('#query')
    const results = page.locator('#panel .scroll button')
    const focused = (locator) => locator.evaluate((el) => el === document.activeElement)
    await page.focus('#search')
    await press('Enter')
    assert(await focused(query))
    await press('ArrowDown')
    assert(await focused(results.first()))
    await press('ArrowDown')
    assert(await focused(results.nth(1)))
    await press('ArrowUp')
    await press('ArrowUp')
    assert(await focused(query))
    await page.locator('#panel .scroll').evaluate((el) => {
      el.scrollTop = el.scrollHeight
    })
    await query.fill('a')
    assert.equal(await page.locator('#panel .scroll').evaluate((el) => el.scrollTop), 0)
    await query.fill('zzznotaplace')
    await press('ArrowDown')
    assert(await focused(query))
    assert.match(await page.innerText('#panel [role=status]'), /No matches/)
    await query.fill('water 7')
    await press('ArrowDown')
    await press('Enter')
    await page.waitForSelector('#panel.story')
    assert.match(await page.innerText('#panel h2'), /Water 7/)
    await press('Escape')
    assert(await focused(page.locator('#search')))
    assert.deepEqual(errors, [])
    console.log(engine.name(), 'keyboard search, scroll reset, empty results and focus return OK')
  } finally {
    await browser.close()
  }
}
