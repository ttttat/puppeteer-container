const { execSync } = require('child_process')
const puppeteer = require('puppeteer-core')

async function main() {
  const browser = await puppeteer.launch({
    executablePath: execSync('which google-chrome-stable').toString().trim(),
		headless: true,
		args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
	})

	try {
		const page = await browser.newPage()

		// GIGAZINEを表示
		await page.goto('https://xxxx', { waitUntil: 'domcontentloaded' })
		console.log('Loaded https://xxxx')

		// スクリーンショットを取得
		await page.screenshot({ path: 'screenshot.png', fullPage: true })
		console.log('Saved screenshot.png')

		// 最初の記事をクリック
		await page.waitForSelector('.content a', { timeout: 10000 })
		await page.click('.content a')
		console.log('Clicked!')
	} finally {
		await browser.close()
	}
}

main().catch((err) => {
	console.error(err)
	process.exit(1)
})
