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

    noteOnPage(noteText) {
        const hasText = 'contains(., "' + noteText + '")'
        return $('(//*[' + hasText + '][not(*[' + hasText + '])])[1]')
    }

    async waitForNoteOnPage(noteText) {
        const note = this.noteOnPage(noteText)
        await note.waitForDisplayed()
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
        const newNote = this.noteOnPage(noteText)
        await newNote.waitForDisplayed()
    }
}

export default new NotesPage()
