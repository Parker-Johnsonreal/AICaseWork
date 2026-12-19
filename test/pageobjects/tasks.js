import Page from './page.js'

class TasksPage extends Page {

    get tasksTab() {
        return $('(//button[@role="tab"][.//*[normalize-space(text())="Tasks"]])[1]')
    }

    get addTaskButton() {
        return $('button=Add Task')
    }

    get taskTitleInput() {
        return $('input[placeholder="Enter Task Title"]')
    }

    get descriptionInput() {
        return $('(//*[@role="dialog"]//textarea)[1]')
    }

    get saveButton() {
        return $('//*[@role="dialog"]//button[normalize-space()="Save"]')
    }

    get cancelButton() {
        return $('[data-testid="task-dialog-cancel-button"]')
    }

    get discardYesButton() {
        return $('(//*[@role="dialog"][.//*[normalize-space(text())="Discard changes?"]]//button[normalize-space()="Yes"])[1]')
    }

    get taskFilter() {
        return $('[role="combobox"]*=Filter Tasks')
    }

    get allMyTasksTab() {
        return $('(//button[@role="tab"][.//*[normalize-space(text())="All My Tasks"]])[1]')
    }

    tasksWithText(taskTitle) {
        const hasText = 'contains(., "' + taskTitle + '")'
        return $$('//*[' + hasText + '][not(*[' + hasText + '])]')
    }

    async isTaskShown(taskTitle) {
        const tasks = await this.tasksWithText(taskTitle)
        for (const task of tasks) {
            const shown = await task.isDisplayed()
            if (shown) {
                return true
            }
        }
        return false
    }

    openDashboard() {
        return super.open('')
    }

    async openTasksTab() {
        await this.tasksTab.waitForDisplayed()
        await this.tasksTab.click()
        await this.addTaskButton.waitForDisplayed()
    }

    async openAddTaskForm() {
        await this.addTaskButton.click()
        await this.taskTitleInput.waitForDisplayed()
    }

    async waitForTaskOnPage(taskTitle) {
        await browser.waitUntil(async () => {
            const shown = await this.isTaskShown(taskTitle)
            return shown
        }, { timeout: 30000, timeoutMsg: 'The task "' + taskTitle + '" was not shown on the page' })
    }

    async cancelAddTaskForm() {
        await this.cancelButton.click()
        await this.discardYesButton.waitForDisplayed()
        await this.discardYesButton.click()
        await this.taskTitleInput.waitForDisplayed({ reverse: true })
    }

    async addTask(taskTitle, description) {
        await this.openAddTaskForm()
        await this.taskTitleInput.setValue(taskTitle)
        await this.descriptionInput.setValue(description)
        await this.saveButton.waitForEnabled()
        await this.saveButton.click()
        await this.taskTitleInput.waitForDisplayed({ reverse: true })
    }

    async showAllMyTasksOnDashboard() {
        await this.openDashboard()
        await this.allMyTasksTab.waitForDisplayed()
        await this.allMyTasksTab.click()
    }
}

export default new TasksPage()
