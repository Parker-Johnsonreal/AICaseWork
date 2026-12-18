import Page from './page.js'

class LoginPage extends Page {

    get inputUsername() {
        return $('[data-testid="login-username"]')
    }

    get inputPassword() {
        return $('[data-testid="login-password"]')
    }

    get btnLogin() {
        return $('[data-testid="login-submit"]')
    }

    get clientsMenuItem() {
        return $('[data-testid="vert-nav-clients-parties"]')
    }

    open() {
        return super.open('')
    }

    async login() {
        const username = process.env.CASEWORK_USERNAME
        const password = process.env.CASEWORK_PASSWORD

        await this.open()
        await this.inputUsername.waitForDisplayed()
        await this.inputUsername.setValue(username)
        await this.inputPassword.setValue(password)
        await this.btnLogin.click()
        await this.clientsMenuItem.waitForDisplayed({ timeout: 60000 })
    }
}

export default new LoginPage()
