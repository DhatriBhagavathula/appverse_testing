class SettingsPage {

    // ================= SETTINGS MENU =================

    get settingsMenu() {
        return $('//button[contains(.,"Settings")]')
    }

    get appsPageMenu() {
        return $('//li[contains(.,"Apps page")]')
    }

    // ================= APPS PAGE SETTINGS =================

    get defaultLayoutDropdown() {
        return $('//label[contains(.,"Default Layout")]/following::p-dropdown[1]')
    }

    get splitLayoutOption() {
        return $('//li[@role="option" and contains(.,"Split Layout")]')
    }

    get saveButton() {
        return $('//p-button[@label="Save"]//button')
    }

    get splitLayoutText() {
        return $('//span[contains(text(),"Split Layout")]')
    }

    get appGridLayoutOption() {
        return $('//li[@role="option" and contains(.,"App Grid Layout")]')
    }

    get appGridLayoutSelected() {
        return $('//span[contains(text(),"App Grid Layout")]')
    }

    get appsMenu() {
        return $('//button[contains(.,"Apps")]')
    }

    get allCategoriesFolder() {
        return $('//*[contains(text(),"All categories")]')
    }


    // ================= ACTIONS =================

    async openSettings() {
        await this.settingsMenu.waitForClickable()
        await this.settingsMenu.click()
    }

    async openAppsPageSettings() {
        await this.appsPageMenu.waitForClickable()
        await this.appsPageMenu.click()
    }

    async selectSplitLayout() {
        await this.defaultLayoutDropdown.waitForClickable()
        await this.defaultLayoutDropdown.click()

        await this.splitLayoutOption.waitForClickable()
        await this.splitLayoutOption.click()
    }

    async saveSettings() {
        
        await this.saveButton.waitForDisplayed({
        timeout: 10000})

        await this.saveButton.scrollIntoView()

        await browser.pause(1000)

        await browser.execute((el) => {
            el.click()}, 
            await this.saveButton)
    }

    async navigateToAppsPage() {
        await this.appsMenu.waitForClickable()
        await this.appsMenu.click()
    }

    async openApps() {
        
        await this.appsMenu.waitForExist({ timeout: 15000 })

        await this.appsMenu.scrollIntoView()

        await browser.pause(1000)

        await browser.execute(
            el => el.click(),
            await this.appsMenu)
    }

    async selectAppGridLayout() {
        
        await this.defaultLayoutDropdown.waitForClickable()
        await this.defaultLayoutDropdown.click()

        await this.appGridLayoutOption.waitForClickable()
        await this.appGridLayoutOption.click()
    }
}

export default new SettingsPage()