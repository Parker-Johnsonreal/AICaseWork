import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import CasesPage from '../pageobjects/cases.page.js'

describe('Case Search and Filters', () => {

    before(async () => {
        await LoginPage.login()
    })

    beforeEach(async () => {
        await CasesPage.open()
        await CasesPage.waitForCases()
    })

    it('MTQA-6703 Search for a case and clear it', async () => {
        const startCount = await CasesPage.getCaseCount()
        const caseName = await CasesPage.getFirstCaseName()

        await CasesPage.search(caseName)
        await CasesPage.waitForFewerCases(startCount)
        await expect(CasesPage.caseButton(caseName)).toBeDisplayed()

        await CasesPage.clearSearchButton.click()
        await expect(CasesPage.searchBox).toHaveValue('')
        await CasesPage.waitForCaseCount(startCount)
    })

    it('MTQA-6704 Search with no matches', async () => {
        const noMatchText = 'NoMatch' + Date.now()

        await CasesPage.search(noMatchText)
        await CasesPage.waitForCaseCount(0)
    })

    it('MTQA-6705 Filter by status and clear it', async () => {
        const status = 'Closed'
        const startCount = await CasesPage.getCaseCount()

        await CasesPage.filterByStatus(status)
        await expect(CasesPage.statusFilterTag).toHaveText(expect.stringContaining(status))
        await CasesPage.waitForFewerCases(startCount)

        const statuses = await CasesPage.getStatuses()
        for (const shownStatus of statuses) {
            expect(shownStatus).toBe(status)
        }

        await CasesPage.clearFilters()
        await CasesPage.waitForCaseCount(startCount)
    })

    it('MTQA-6779 Filter by Active status', async () => {
        const status = 'Active'
        const startCount = await CasesPage.getCaseCount()

        await CasesPage.filterByStatus(status)
        await expect(CasesPage.statusFilterTag).toHaveText(expect.stringContaining(status))
        await CasesPage.waitForFewerCases(startCount)

        const statuses = await CasesPage.getStatuses()
        for (const shownStatus of statuses) {
            expect(shownStatus).toBe(status)
        }

        await CasesPage.clearFilters()
    })

    it('MTQA-6780 Remove a status filter with its tag', async () => {
        const status = 'Closed'
        const startCount = await CasesPage.getCaseCount()

        await CasesPage.filterByStatus(status)
        await expect(CasesPage.statusFilterTag).toHaveText(expect.stringContaining(status))
        await CasesPage.waitForFewerCases(startCount)

        await CasesPage.removeStatusFilterWithTag()
        await CasesPage.waitForCaseCount(startCount)
    })
})
