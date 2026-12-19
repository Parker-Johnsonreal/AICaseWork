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

    get allButtons() {
        return $$('button')
    }

    get taskFilter() {
        return $('[role="combobox"]*=Filter Tasks')
    }

    get allMyTasksTab() {
        return $('(//button[@role="tab"][.//*[normalize-space(text())="All My Tasks"]])[1]')
    }

    taskOnPage(taskTitle) {
        return $('(//*[contains(text(), "' + taskTitle + '")])[1]')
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

    async clickVisibleButton(buttonText) {
        const buttons = await this.allButtons
        for (const button of buttons) {
            const isShown = await button.isDisplayed()
            if (isShown) {
                const text = await button.getText()
                const cleanText = text.trim()
                if (cleanText === buttonText) {
                    await button.click()
                    return
                }
            }
        }
        throw new Error('No visible button with the text ' + buttonText)
    }

    async waitForTaskOnPage(taskTitle) {
        const task = this.taskOnPage(taskTitle)
        await task.waitForDisplayed()
    }

    async closeAddTaskForm() {
        await this.clickVisibleButton('Close')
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
