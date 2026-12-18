import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import CasesPage from '../pageobjects/cases.page.js'
import CaseInfoPage from '../pageobjects/caseInfo.page.js'

describe('Create and Edit a Case', () => {

    const createdCaseUrls = []

    before(async () => {
        await LoginPage.login()
    })

    after(async () => {
        for (const caseUrl of createdCaseUrls) {
            await CaseInfoPage.deleteCase(caseUrl)
        }
    })

    it('MTQA-6706 Empty form cannot be submitted', async () => {
        await CasesPage.open()
        await CasesPage.waitForCases()
        await CasesPage.createCaseButton.click()
        await CaseInfoPage.waitForNewCaseForm()

        await expect(CaseInfoPage.caseNameInput).toHaveValue('')
        await expect(CaseInfoPage.createButton).toBeDisabled()
    })

    it('MTQA-6707 Create a case', async () => {
        const caseName = CaseInfoPage.makeUniqueName('Create')

        const caseUrl = await CaseInfoPage.createCase(caseName)
        createdCaseUrls.push(caseUrl)

        await CasesPage.open()
        await CasesPage.waitForCases()
        await CasesPage.search(caseName)
        await expect(CasesPage.caseButton(caseName)).toBeDisplayed()
    })

    it('MTQA-6708 Edit a case', async () => {
        const caseName = CaseInfoPage.makeUniqueName('Edit')
        const newName = caseName + ' renamed'

        const caseUrl = await CaseInfoPage.createCase(caseName)
        createdCaseUrls.push(caseUrl)

        await CaseInfoPage.renameCase(newName)
        await browser.refresh()
        await CaseInfoPage.caseNameInput.waitForDisplayed()
        await expect(CaseInfoPage.caseNameInput).toHaveValue(newName)
    })

    it('MTQA-6781 Cancel does not create a case', async () => {
        const caseName = CaseInfoPage.makeUniqueName('Cancel')

        await CasesPage.open()
        await CasesPage.waitForCases()
        await CasesPage.createCaseButton.click()
        await CaseInfoPage.waitForNewCaseForm()
        await CaseInfoPage.caseNameInput.setValue(caseName)
        await expect(CaseInfoPage.caseNameInput).toHaveValue(caseName)

        await CaseInfoPage.cancelNewCase()
        await CasesPage.waitForCases()
        await CasesPage.search(caseName)
        await CasesPage.waitForCaseCount(0)
    })

    it('MTQA-6782 Retained By is required', async () => {
        const caseName = CaseInfoPage.makeUniqueName('No client')

        await CasesPage.open()
        await CasesPage.waitForCases()
        await CasesPage.createCaseButton.click()
        await CaseInfoPage.waitForNewCaseForm()
        await CaseInfoPage.caseNameInput.setValue(caseName)
        await expect(CaseInfoPage.caseNameInput).toHaveValue(caseName)

        await CaseInfoPage.pickTodayAsRetainedDate()
        await expect(CaseInfoPage.retainedDateInput).not.toHaveValue('')

        await expect(CaseInfoPage.createButton).toBeDisabled()
        await CaseInfoPage.cancelNewCase()
    })
})
