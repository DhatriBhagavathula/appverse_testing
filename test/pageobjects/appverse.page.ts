class AppsPage {

    get homeSidebar() {
        return $("//button[.//div[contains(text(),'Home')]]")}

    async waitForAppsPage() {

        await browser.waitUntil(
            async () => (await browser.getUrl()).includes('/apps/list'),
            {
                timeout: 20000,
                timeoutMsg: 'Apps list page did not load'
            })
    }

    async clickHome() {

        const home = await this.homeSidebar

        await home.waitForClickable({ timeout: 20000 })

        await home.click()
    }

    async validateHomePage() {

        await browser.waitUntil(
            async () => (await browser.getUrl()).includes('/home-page'),
            {
                timeout: 20000,
                timeoutMsg: 'Home page did not load'
            })
    }
}

export default new AppsPage()