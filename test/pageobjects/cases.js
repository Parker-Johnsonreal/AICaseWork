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
        return $('(//button[normalize-space()="Clear Filters"]/following::button[normalize-space()="Close"])[1]')
    }

    get statusFilterTag() {
        return $('button*=Status:')
    }

    get rows() {
        return $$('[role="row"]')
    }

    get firstCaseNameButton() {
        const caseButtons = $$('[role="gridcell"] button')
        return caseButtons[0]
    }

    get createCaseButton() {
        return $('button=Create Case')
    }

    statusOptionButton(status) {
        return $('(//button[normalize-space()="Clear Filters"]/following::*[normalize-space(text())="' + status + '"]/following::button[1])[1]')
    }

    caseButton(caseName) {
        return $('button=' + caseName)
    }

    open() {
        return super.open('cases')
    }

    async waitForCases() {
        await this.firstCaseNameButton.waitForDisplayed()
    }

    async getCellText(cellNumber) {
        const texts = []
        const rows = await this.rows
        for (const row of rows) {
            const cells = await row.$$('[role="gridcell"]')
            if (cells.length > cellNumber) {
                const cell = cells[cellNumber]
                const text = await cell.getText()
                const cleanText = text.trim()
                texts.push(cleanText)
            }
        }
        return texts
    }

    async getCaseCount() {
        const caseNames = await this.getCellText(0)
        return caseNames.length
    }

    async getFirstCaseName() {
        const caseNames = await this.getCellText(0)
        for (const name of caseNames) {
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
        const statusColumn = 4
        const statuses = await this.getCellText(statusColumn)
        return statuses
    }
}

export default new CasesPage()
