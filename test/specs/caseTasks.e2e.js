import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import CaseInfoPage from '../pageobjects/caseInfo.page.js'
import TasksPage from '../pageobjects/tasks.page.js'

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
        await CaseInfoPage.deleteCase(caseUrl)
    })

    it('TK-01 Description is required', async () => {
        const taskTitle = TasksPage.makeUniqueName('Task no description')

        await TasksPage.openAddTaskForm()
        await TasksPage.taskTitleInput.setValue(taskTitle)
        await expect(TasksPage.saveButton).toBeDisabled()

        await TasksPage.closeAddTaskForm()
    })

    it('TK-02 Add a task', async () => {
        const taskTitle = TasksPage.makeUniqueName('Task')
        const description = 'Task added by an automated test'

        await TasksPage.addTask(taskTitle, description)

        await expect(TasksPage.taskFilter).toHaveText(expect.stringContaining('Open Tasks'))
        await expect(TasksPage.taskOnPage(taskTitle)).toBeDisplayed()
    })

    it('TK-03 Task shows on the Dashboard', async () => {
        const taskTitle = TasksPage.makeUniqueName('Dashboard task')
        const description = 'Task for the Dashboard check'

        await TasksPage.addTask(taskTitle, description)
        await expect(TasksPage.taskOnPage(taskTitle)).toBeDisplayed()

        await TasksPage.showAllMyTasksOnDashboard()
        await expect(TasksPage.taskOnPage(taskTitle)).toBeDisplayed()
    })
})
