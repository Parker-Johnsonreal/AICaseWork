import Page from './page.js'

class CasesPage extends Page {

    get searchBox() {
        return $('input[placeholder="Search Cases..."]')
    }

    get clearSearchButton() {
        return $('//label[.//input[@placeholder="Search Cases..."]]//button')
    }

    get filtersButton() {
        return $('button=Filters')
    }

    get clearFiltersButton() {
        return $('button=Clear Filters')
    }

    get filterByCaseStatusButton() {
        return $('button=Filter By Case Status')
    }

    get closeFiltersButton() {
        return $('//button[normalize-space()="Clear Filters"]/following::button[normalize-space()="Close"]')
    }

    get statusFilterTag() {
        return $('button*=Status:')
    }

    get caseNameButtons() {
        return $$('[role="row"] > [role="gridcell"]:nth-child(2) button')
    }

    get statusCells() {
        return $$('[role="row"] > [role="gridcell"]:nth-child(3)')
    }

    get createCaseButton() {
        return $('button=Create Case')
    }

    statusOptionButton(status) {
        return $('//button[normalize-space()="Clear Filters"]/following::*[normalize-space(text())="' + status + '"]/following::button[1]')
    }

    caseButton(caseName) {
        return $('button=' + caseName)
    }

    open() {
        return super.open('cases')
    }

    async waitForCases() {
        const firstCase = this.caseNameButtons[0]
        await firstCase.waitForDisplayed()
    }

    async getCaseCount() {
        const buttons = await this.caseNameButtons
        return buttons.length
    }

    async getFirstCaseName() {
        const buttons = await this.caseNameButtons
        for (const button of buttons) {
            const name = await button.getText()
            if (name.length >= 3) {
                return name
            }
        }
        return ''
    }

    async search(text) {
        await this.searchBox.setValue(text)
    }

    async waitForCaseCount(expectedCount) {
        await browser.waitUntil(async () => {
            const count = await this.getCaseCount()
            return count === expectedCount
        }, { timeoutMsg: 'The case list never showed ' + expectedCount + ' cases' })
    }

    async waitForFewerCases(startCount) {
        await browser.waitUntil(async () => {
            const count = await this.getCaseCount()
            return count < startCount
        }, { timeoutMsg: 'The case list did not get shorter' })
    }

    async filterByStatus(status) {
        await this.filtersButton.click()
        await this.filterByCaseStatusButton.waitForDisplayed()
        await this.filterByCaseStatusButton.click()
        const optionButton = this.statusOptionButton(status)
        await optionButton.waitForDisplayed()
        await optionButton.click()
        await this.closeFiltersButton.click()
        await this.statusFilterTag.waitForDisplayed()
    }

    async clearFilters() {
        await this.filtersButton.click()
        await this.clearFiltersButton.waitForDisplayed()
        await this.clearFiltersButton.click()
        await this.closeFiltersButton.click()
        await this.statusFilterTag.waitForDisplayed({ reverse: true })
    }

    async removeStatusFilterWithTag() {
        await this.statusFilterTag.click()
        await this.statusFilterTag.waitForDisplayed({ reverse: true })
    }

    async getStatuses() {
        const statuses = []
        const cells = await this.statusCells
        for (const cell of cells) {
            const text = await cell.getText()
            const status = text.trim()
            statuses.push(status)
        }
        return statuses
    }
}

export default new CasesPage()
