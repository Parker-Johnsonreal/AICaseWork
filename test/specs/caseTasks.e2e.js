import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import CaseInfoPage from '../pageobjects/caseInfo.js'
import TasksPage from '../pageobjects/tasks.js'

describe('Case Tasks', () => {

    let caseUrl = ''

    before(async () => {
        await LoginPage.login()
        const caseName = CaseInfoPage.makeUniqueName('Tasks')
        caseUrl = await CaseInfoPage.createCase(caseName)
    })

    beforeEach(async () => {
        await CaseInfoPage.openCase(caseUrl)
        await TasksPage.openTasksTab()
    })

    after(async () => {
        if (caseUrl !== '') {
            await CaseInfoPage.deleteCase(caseUrl)
        }
    })

    it('MTQA-6709 Description is required', async () => {
        const taskTitle = TasksPage.makeUniqueName('Task no description')

        await TasksPage.openAddTaskForm()
        await TasksPage.taskTitleInput.setValue(taskTitle)
        await expect(TasksPage.saveButton).toBeDisabled()

        await TasksPage.cancelAddTaskForm()
    })

    it('MTQA-6710 Add a task', async () => {
        const taskTitle = TasksPage.makeUniqueName('Task')
        const description = 'Task added by an automated test'

        await TasksPage.addTask(taskTitle, description)

        await expect(TasksPage.taskFilter).toHaveText(expect.stringContaining('Open Tasks'))
        await TasksPage.waitForTaskOnPage(taskTitle)
        const shownInCase = await TasksPage.isTaskShown(taskTitle)
        expect(shownInCase).toBe(true)
    })

    it('MTQA-6711 Task shows on the Dashboard', async () => {
        const taskTitle = TasksPage.makeUniqueName('Dashboard task')
        const description = 'Task for the Dashboard check'

        await TasksPage.addTask(taskTitle, description)
        await TasksPage.waitForTaskOnPage(taskTitle)
        const shownInCase = await TasksPage.isTaskShown(taskTitle)
        expect(shownInCase).toBe(true)

        await TasksPage.showAllMyTasksOnDashboard()
        await TasksPage.waitForTaskOnPage(taskTitle)
        const shownOnDashboard = await TasksPage.isTaskShown(taskTitle)
        expect(shownOnDashboard).toBe(true)
    })

    it('MTQA-6783 Cancel does not save a task', async () => {
        const taskTitle = TasksPage.makeUniqueName('Cancelled without saving')
        const description = 'This task should not be saved'

        await TasksPage.openAddTaskForm()
        await TasksPage.taskTitleInput.setValue(taskTitle)
        await TasksPage.descriptionInput.setValue(description)
        await expect(TasksPage.taskTitleInput).toHaveValue(taskTitle)
        await expect(TasksPage.descriptionInput).toHaveValue(description)

        await TasksPage.cancelAddTaskForm()
        await expect(TasksPage.addTaskButton).toBeDisplayed()
        const shownAfterCancel = await TasksPage.isTaskShown(taskTitle)
        expect(shownAfterCancel).toBe(false)
    })

    it('MTQA-6784 Task description is limited to 500 characters', async () => {
        const tooLongText = TasksPage.makeLongText(510)
        const allowedText = TasksPage.makeLongText(500)

        await TasksPage.openAddTaskForm()
        await TasksPage.descriptionInput.setValue(tooLongText)
        await expect(TasksPage.descriptionInput).toHaveValue(allowedText)

        await TasksPage.cancelAddTaskForm()
    })
})
