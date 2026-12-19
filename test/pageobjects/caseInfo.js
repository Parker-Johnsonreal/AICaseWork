import Page from './page.js'
import CasesPage from './cases.js'

class CaseInfoPage extends Page {

    get caseNameInput() {
        return $('input[placeholder="Enter case name"]')
    }

    get retainedDateInput() {
        return $('input[placeholder="Select a date..."]')
    }

    get selectClientDropdown() {
        return $('aria/Select Client')
    }

    get clientOptions() {
        return $$('[role="option"]')
    }

    get createButton() {
        return $('button=Create')
    }

    get cancelButton() {
        return $('button=Cancel')
    }

    get updateButton() {
        return $('button=Update')
    }

    get moreButton() {
        return $('aria/More')
    }

    get deleteCaseMenuItem() {
        return $('[role="menuitem"]*=Delete Case')
    }

    get confirmDeleteButton() {
        return $('(//*[@role="dialog"]//button[normalize-space()="Yes"])[1]')
    }

    get caseInfoTab() {
        return $('(//button[@role="tab"][.//*[normalize-space(text())="Case Info"]])[1]')
    }

    todayButton() {
        const months = ['January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December']
        const today = new Date()
        const day = today.getDate()
        const monthName = months[today.getMonth()]
        const year = today.getFullYear()
        const label = day + ', ' + monthName + ', ' + year
        return $('button[aria-label="' + label + '"]')
    }

    openNewCaseForm() {
        return super.open('case/new')
    }

    async waitForNewCaseForm() {
        await this.caseNameInput.waitForDisplayed()
    }

    async pickTodayAsRetainedDate() {
        await this.retainedDateInput.click()
        const dayButton = this.todayButton()
        await dayButton.waitForDisplayed()
        await dayButton.click()
    }

    async pickFirstClient() {
        await this.selectClientDropdown.click()
        const firstClient = this.clientOptions[0]
        await firstClient.waitForDisplayed()
        await firstClient.click()
    }

    async createCase(caseName) {
        await this.openNewCaseForm()
        await this.waitForNewCaseForm()
        await this.caseNameInput.setValue(caseName)
        await this.pickTodayAsRetainedDate()
        await this.pickFirstClient()
        await this.createButton.waitForEnabled()
        await this.createButton.click()

        await browser.waitUntil(async () => {
            const url = await browser.getUrl()
            const stillOnNewForm = url.includes('/case/new')
            return stillOnNewForm === false
        }, { timeoutMsg: 'The page did not leave the New Case form after clicking Create' })

        const caseUrl = await this.openCaseFromList(caseName)
        return caseUrl
    }

    async openCaseFromList(caseName) {
        await CasesPage.open()
        await CasesPage.waitForCases()
        await CasesPage.search(caseName)
        const caseButton = CasesPage.caseButton(caseName)
        await caseButton.waitForDisplayed()
        await caseButton.click()
        await this.updateButton.waitForDisplayed()
        const caseUrl = await browser.getUrl()
        return caseUrl
    }

    async cancelNewCase() {
        await this.cancelButton.click()
        await browser.waitUntil(async () => {
            const url = await browser.getUrl()
            const stillOnNewForm = url.includes('/case/new')
            return stillOnNewForm === false
        }, { timeoutMsg: 'The page did not leave the New Case form after clicking Cancel' })
    }

    async openCase(caseUrl) {
        await browser.url(caseUrl)
        await this.updateButton.waitForDisplayed()
    }

    async renameCase(newName) {
        await this.caseInfoTab.waitForDisplayed()
        await this.caseInfoTab.click()
        await this.caseNameInput.waitForDisplayed()
        await this.caseNameInput.clearValue()
        await this.caseNameInput.setValue(newName)
        await this.updateButton.waitForEnabled()
        await this.updateButton.click()
        await this.updateButton.waitForEnabled({ reverse: true })
    }

    async deleteCase(caseUrl) {
        await this.openCase(caseUrl)
        await this.moreButton.click()
        await this.deleteCaseMenuItem.waitForDisplayed()
        await this.deleteCaseMenuItem.click()
        await this.confirmDeleteButton.waitForDisplayed()
        await this.confirmDeleteButton.click()

        await browser.waitUntil(async () => {
            const url = await browser.getUrl()
            return url !== caseUrl
        }, { timeoutMsg: 'The case page did not close after deleting the case' })
    }
}

export default new CaseInfoPage()
