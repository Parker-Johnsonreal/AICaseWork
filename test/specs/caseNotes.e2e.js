import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import CaseInfoPage from '../pageobjects/caseInfo.page.js'
import NotesPage from '../pageobjects/notes.page.js'

describe('Case Notes', () => {

    let caseAUrl = ''
    let caseBUrl = ''

    before(async () => {
        await LoginPage.login()
        const caseAName = CaseInfoPage.makeUniqueName('Notes A')
        caseAUrl = await CaseInfoPage.createCase(caseAName)
        const caseBName = CaseInfoPage.makeUniqueName('Notes B')
        caseBUrl = await CaseInfoPage.createCase(caseBName)
    })

    beforeEach(async () => {
        await CaseInfoPage.openCase(caseAUrl)
        await NotesPage.openNotesTab()
    })

    after(async () => {
        await CaseInfoPage.deleteCase(caseAUrl)
        await CaseInfoPage.deleteCase(caseBUrl)
    })

    it('NT-01 Empty note cannot be added', async () => {
        await expect(NotesPage.noteInput).toHaveValue('')
        await expect(NotesPage.addNoteButton).toBeDisabled()
    })

    it('NT-02 Add a note and it persists', async () => {
        const noteText = NotesPage.makeUniqueName('Note')

        await NotesPage.addNote(noteText)
        await expect(NotesPage.noteOnPage(noteText)).toBeDisplayed()

        await browser.refresh()
        await CaseInfoPage.updateButton.waitForDisplayed()
        await NotesPage.openNotesTab()
        await expect(NotesPage.noteOnPage(noteText)).toBeDisplayed()
    })

    it('NT-03 Notes stay on their case', async () => {
        const noteText = NotesPage.makeUniqueName('Case A only note')

        await NotesPage.addNote(noteText)

        await CaseInfoPage.openCase(caseBUrl)
        await NotesPage.openNotesTab()
        await expect(NotesPage.addNoteButton).toBeDisplayed()
        await expect(NotesPage.noteOnPage(noteText)).not.toBeDisplayed()
    })
})
