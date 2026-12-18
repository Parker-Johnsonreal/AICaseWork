import { browser, expect } from '@wdio/globals'

describe('WebdriverIO site', () => {
    it('should have the right title', async () => {
        await browser.url('/')
        await expect(browser).toHaveTitle(expect.stringContaining('WebdriverIO'))
    })
})
