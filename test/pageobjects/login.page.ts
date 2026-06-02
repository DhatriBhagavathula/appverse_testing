class LoginPage {

    // ===== ELEMENTS =====
    get username() {
        return $('#userIdentitytext')
    }

    get password() {
        return $('#password')
    }

    get loginBtn() {
        return $('button[type="submit"]')
    }

    // ===== MULTIPLE SESSION POPUP =====
    get useHereBtn() {
        return $('//button[normalize-space()="USE HERE"]')
    }

    get sessionPopup() {
        return $('//div[contains(text(),"Multiple Sessions")]')
    }

    // ===== OPEN =====
    async open() {
        await browser.url('https://accounts.test.viewzenlabs.in')
    }

    // ===== LOGIN =====
    async login(username: string, password: string) {

        await this.username.waitForDisplayed({ timeout: 20000 })
        await this.username.setValue(username)

        await this.password.setValue(password)

        await this.loginBtn.click()

        await browser.pause(2000)

    // ===== HANDLE MULTIPLE SESSION POPUP =====
        const isPopupVisible = await this.useHereBtn.isDisplayed().catch(() => false)

        if (isPopupVisible) {
            await this.useHereBtn.waitForClickable({ timeout: 60000 })
            await this.useHereBtn.click()
        }

    // ===== ENSURE LOGIN SUCCESS (URL CHANGE) =====
        await browser.waitUntil(
            async () => !(await browser.getUrl()).includes('login'),
            {
                timeout: 20000,
                timeoutMsg: 'Login failed or stuck on login page'
            }
        )
    }

    async waitForLoginPage() {
        await this.username.waitForDisplayed({ timeout: 20000 })
        
        await browser.waitUntil(
            async () => (await browser.getUrl()).includes('login'),
            {
                timeout: 20000,
                timeoutMsg: 'Login page not displayed'
            })
    }
}

export default new LoginPage()