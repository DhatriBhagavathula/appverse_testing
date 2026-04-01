class DashboardPage {

    get appverseSeeMore() {
        return $("//p[contains(text(),'APPVERSE')]/following::button[contains(@class,'see-more')][1]")}

    async clickSeeMore() {

        await this.appverseSeeMore.waitForClickable({ timeout: 20000 })

        const oldWindows = await browser.getWindowHandles()

        await this.appverseSeeMore.click()

        // wait for new tab
        await browser.waitUntil(
            async () => (await browser.getWindowHandles()).length > oldWindows.length,
            { timeout: 10000 }
        )

        const newWindows = await browser.getWindowHandles()

        const newTab = newWindows.find(handle => !oldWindows.includes(handle))

        if (newTab) {
            await browser.switchToWindow(newTab)
        }
    }
}

export default new DashboardPage()