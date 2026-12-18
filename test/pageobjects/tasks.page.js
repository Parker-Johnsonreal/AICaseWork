import Page from './page.js'

class TasksPage extends Page {

    get tasksTab() {
        return $('//button[@role="tab"][normalize-space()="Tasks"]')
    }

    get addTaskButton() {
        return $('button=Add Task')
    }

    get taskDialog() {
        return $('[role="dialog"]')
    }

    get taskTitleInput() {
        return $('input[placeholder="Enter Task Title"]')
    }

    get descriptionInput() {
        return $('//*[@role="dialog"]//textarea')
    }

    get saveButton() {
        return $('//*[@role="dialog"]//button[normalize-space()="Save"]')
    }

    get closeButton() {
        return $('//*[@role="dialog"]//button[normalize-space()="Close"]')
    }

    get taskFilter() {
        return $('[role="combobox"]*=Filter Tasks')
    }

    get allMyTasksTab() {
        return $('//button[@role="tab"][normalize-space()="All My Tasks"]')
    }

    taskOnPage(taskTitle) {
        return $('*=' + taskTitle)
    }

    openDashboard() {
        return super.open('')
    }

    async openTasksTab() {
        await this.tasksTab.click()
        await this.addTaskButton.waitForDisplayed()
    }

    async openAddTaskForm() {
        await this.addTaskButton.click()
        await this.taskTitleInput.waitForDisplayed()
    }

    async closeAddTaskForm() {
        await this.closeButton.click()
        await this.taskDialog.waitForDisplayed({ reverse: true })
    }

    async addTask(taskTitle, description) {
        await this.openAddTaskForm()
        await this.taskTitleInput.setValue(taskTitle)
        await this.descriptionInput.setValue(description)
        await this.saveButton.waitForEnabled()
        await this.saveButton.click()
        await this.taskDialog.waitForDisplayed({ reverse: true })
    }

    async showAllMyTasksOnDashboard() {
        await this.openDashboard()
        await this.allMyTasksTab.waitForDisplayed()
        await this.allMyTasksTab.click()
    }
}

export default new TasksPage()
