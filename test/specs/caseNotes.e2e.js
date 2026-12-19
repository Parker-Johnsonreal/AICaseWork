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

    it('MTQA-6712 Empty note cannot be added', async () => {
        await expect(NotesPage.noteInput).toHaveValue('')
        await expect(NotesPage.addNoteButton).toBeDisabled()
    })

    it('MTQA-6713 Add a note and it persists', async () => {
        const noteText = NotesPage.makeUniqueName('Note')

        await NotesPage.addNote(noteText)
        const shownBeforeRefresh = await NotesPage.isNoteShown(noteText)
        expect(shownBeforeRefresh).toBe(true)

        await browser.refresh()
        await CaseInfoPage.updateButton.waitForDisplayed()
        await NotesPage.openNotesTab()
        await NotesPage.waitForNoteOnPage(noteText)
        const shownAfterRefresh = await NotesPage.isNoteShown(noteText)
        expect(shownAfterRefresh).toBe(true)
    })

    it('MTQA-6714 Notes stay on their case', async () => {
        const noteText = NotesPage.makeUniqueName('Case A only note')

        await NotesPage.addNote(noteText)

        await CaseInfoPage.openCase(caseBUrl)
        await NotesPage.openNotesTab()
        await expect(NotesPage.addNoteButton).toBeDisplayed()
        const shownOnCaseB = await NotesPage.isNoteShown(noteText)
        expect(shownOnCaseB).toBe(false)
    })

    it('MTQA-6785 Note is limited to 2,000 characters', async () => {
        const tooLongText = NotesPage.makeLongText(2010)
        const allowedText = NotesPage.makeLongText(2000)

        await expect(NotesPage.noteInput).toHaveValue('')
        await NotesPage.noteInput.setValue(tooLongText)
        await expect(NotesPage.noteInput).toHaveValue(allowedText)

        await NotesPage.noteInput.clearValue()
    })

    it('MTQA-6786 Note field clears after adding a note', async () => {
        const noteText = NotesPage.makeUniqueName('Clear check note')

        await NotesPage.noteInput.setValue(noteText)
        await expect(NotesPage.addNoteButton).toBeEnabled()

        await NotesPage.addNote(noteText)
        const shown = await NotesPage.isNoteShown(noteText)
        expect(shown).toBe(true)
        await expect(NotesPage.noteInput).toHaveValue('')
        await expect(NotesPage.addNoteButton).toBeDisabled()
    })
})
