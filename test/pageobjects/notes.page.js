import Page from './page.js'

class NotesPage extends Page {

    get notesTab() {
        return $('(//button[@role="tab"][.//*[normalize-space(text())="Notes"]])[1]')
    }

    get noteInput() {
        return $('[placeholder="Note text"]')
    }

    get addNoteButton() {
        return $('button=Add Note')
    }

    get noteCreatedMessage() {
        return $('(//*[contains(text(), "Case Note Created")])[1]')
    }

    notesWithText(noteText) {
        const hasText = 'contains(., "' + noteText + '")'
        return $$('//*[' + hasText + '][not(*[' + hasText + '])]')
    }

    async isNoteShown(noteText) {
        const notes = await this.notesWithText(noteText)
        for (const note of notes) {
            const shown = await note.isDisplayed()
            if (shown) {
                return true
            }
        }
        return false
    }

    async waitForNoteOnPage(noteText) {
        await browser.waitUntil(async () => {
            const shown = await this.isNoteShown(noteText)
            return shown
        }, { timeoutMsg: 'The note "' + noteText + '" was not shown on the page' })
    }

    async openNotesTab() {
        await this.notesTab.waitForDisplayed()
        await this.notesTab.click()
        await this.noteInput.waitForDisplayed()
    }

    async addNote(noteText) {
        await this.noteInput.setValue(noteText)
        await this.addNoteButton.waitForEnabled()
        await this.addNoteButton.click()
        await this.noteCreatedMessage.waitForDisplayed()
        await this.waitForNoteOnPage(noteText)
    }
}

export default new NotesPage()
