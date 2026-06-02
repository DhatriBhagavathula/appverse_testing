import SettingsPage from '../pageobjects/settings.page'
import LoginPage from '../pageobjects/login.page'
import DashboardPage from '../pageobjects/dashboard.page'
import AppsPage from '../pageobjects/appverse.page'

describe('SETTINGS FLOW', () => {

    beforeEach(async () => {
        await LoginPage.open()
        await LoginPage.login("dhatri", "Dhatri@24")
        await DashboardPage.clickSeeMore()
        await AppsPage.waitForAppsPage()
    })

    it('TC_SETTINGS_001 Verify Apps Page Split Layout', async () => {

    await SettingsPage.openSettings()

    await SettingsPage.openAppsPageSettings()

    await SettingsPage.selectSplitLayout()

    await SettingsPage.saveSettings()

    await browser.pause(3000)

    await SettingsPage.openApps()
    
    await SettingsPage.allCategoriesFolder.waitForDisplayed({
        timeout: 15000
    })

    await expect(
        SettingsPage.allCategoriesFolder
    ).toBeDisplayed()

    await SettingsPage.openSettings()

    await SettingsPage.openAppsPageSettings()

    await SettingsPage.selectAppGridLayout()

    await SettingsPage.saveSettings()

    await browser.pause(3000)

    await SettingsPage.openApps()

    await browser.pause(3000)

    await expect(
        SettingsPage.appGridLayoutSelected
    ).toBeDisplayed()
})
})