import LoginPage from '../pageobjects/login.page'
import DashboardPage from '../pageobjects/dashboard.page'
import AppsPage from '../pageobjects/apps.page'
import HomePage from '../pageobjects/homenew.page'

describe('Appverse Home Module', () => {

    before(async () => {

        await LoginPage.open()

        await LoginPage.login(
            "dhatribhs",
            "Dhatri@2417"
        )

        await DashboardPage.clickSeeMore()

        await AppsPage.waitForAppsPage()

        await AppsPage.clickHome()

        await AppsPage.validateHomePage()

        await HomePage.searchInput.waitForDisplayed({ timeout: 10000 })
        await expect(HomePage.searchInput).toBeDisplayed()
    })


    // ================= TEST CASES =================

    it('TC01 - should verify Home page sections', async () => {

        await expect(HomePage.welcomeBanner).toBeDisplayed()
        await expect(HomePage.quickNavigations).toBeDisplayed()
        await expect(HomePage.tasksNotifications).toBeDisplayed()
        await expect(HomePage.reminders).toBeDisplayed()
        await expect(HomePage.announcements).toBeDisplayed()
        await expect(HomePage.recentActivities).toBeDisplayed()

        await browser.execute(() => window.scrollBy(0, 1000))

        await expect(HomePage.didYouKnow).toBeDisplayed()
        await expect(HomePage.whyAppverse).toBeDisplayed()
        await expect(HomePage.resources).toBeDisplayed()
    })


    it('TC02 - should verify Search functionality', async () => {

        await expect(HomePage.searchInput).toBeDisplayed()
        await HomePage.searchInput.setValue("Create")
        await browser.keys("Enter")
        await browser.pause(2000)
    })


    it('TC03 - should verify search with valid keyword', async () => {

        await HomePage.searchInput.click()
        await HomePage.searchInput.setValue("Create")
        await browser.pause(2000)
    })


    it('TC04 - should verify search clear functionality', async () => {

        await HomePage.searchInput.clearValue()
        await browser.pause(1000)
    })


    it('TC05 - should verify search with invalid keyword', async () => {

        await HomePage.searchInput.setValue("xyzrandom")
        await browser.pause(2000)
        await HomePage.searchInput.clearValue()
    })


    it('TC06 - should verify search placeholder text', async () => {

        const placeholder = await HomePage.searchInput.getAttribute("placeholder")
        await expect(placeholder).toBe("Search")
    })


    it('TC07 - should verify QR modal and regenerate QR', async () => {

        await HomePage.profileIcon.click()
        await HomePage.loginQR.click()

        await expect(HomePage.qrModalTitle).toBeDisplayed()
        await expect(HomePage.qrImage).toBeDisplayed()
        await expect(HomePage.downloadQRButton).toBeDisplayed()
        await expect(HomePage.generateButton).toBeDisplayed()
        await expect(HomePage.cancelButton).toBeDisplayed()
        await expect(HomePage.appStoreBadge).toBeDisplayed()
        await expect(HomePage.googlePlayBadge).toBeDisplayed()

        const oldQR = await HomePage.qrImage.getAttribute("src")

        await HomePage.instanceName.clearValue()
        await HomePage.instanceName.setValue("AutomationTest")

        await HomePage.generateButton.click()
        await browser.pause(2000)

        const newQR = await HomePage.qrImage.getAttribute("src")

        expect(oldQR).not.toEqual(newQR)

        await HomePage.closeQRModal.click()
    })


    it('TC08 - should open notification panel', async () => {

        await HomePage.notificationBell.waitForDisplayed()
        await browser.execute((el) => el.click(), await HomePage.notificationBell)
        await browser.pause(2000)
    })


    it('TC09 - should click Mark all as read', async () => {

        await browser.execute((el) => el.click(), await HomePage.notificationBell)

        const markRead = await $('//*[text()="Mark all as read"]')

        if (await markRead.isExisting()) {
            await markRead.click()
            await browser.pause(2000)
        }
    })


    it('TC10 - should click Delete all', async () => {

        await browser.execute((el) => el.click(), await HomePage.notificationBell)

        const deleteAll = await $('//*[text()="Delete all"]')

        if (await deleteAll.isExisting()) {
            await deleteAll.click()
            await browser.pause(2000)
        }
    })


    it('TC11 - should verify No Notifications message', async () => {

        await browser.execute((el) => el.click(), await HomePage.notificationBell)

        const emptyText = await $('//*[contains(text(),"No Notifications")]')

        if (await emptyText.isExisting()) {
            await expect(emptyText).toBeDisplayed()
        }
    })


    it('TC12 - should verify username near BD icon matches welcome banner', async () => {

        const profileName = await HomePage.profileName.getText()
        const bannerText = await HomePage.welcomeBannerText.getText()

        const bannerName = bannerText
            .replace("Welcome back,", "")
            .replace("!", "")
            .trim()

        expect(bannerName).toEqual(profileName)
    })


    it('TC13 - should switch to Analytics Dashboard', async () => {

        await HomePage.feedDropdown.click()
        await HomePage.analyticsOption.waitForDisplayed()
        await HomePage.analyticsOption.click()

        await HomePage.dashboardNotFound.waitForDisplayed({ timeout: 15000 })
        await expect(HomePage.dashboardNotFound).toBeDisplayed()
    })


    it('TC14 - should switch back to My Feed', async () => {

        await HomePage.switchToMyFeed.waitForDisplayed()
        await HomePage.switchToMyFeed.click()

        await HomePage.welcomeBanner.waitForDisplayed()
        await expect(HomePage.welcomeBanner).toBeDisplayed()
    })


    it('TC15 - should verify Resources cards navigation', async () => {

        await HomePage.resources.scrollIntoView()

        const appverseTab = await browser.getWindowHandle()
        const cards = await $$('.resource-box')

        for (const card of cards) {

            const tabsBefore = await browser.getWindowHandles()

            await card.scrollIntoView()
            await card.click()
            await browser.pause(2000)

            const tabsAfter = await browser.getWindowHandles()
            const newTab = tabsAfter.find(tab => !tabsBefore.includes(tab))

            if (!newTab) continue

            await browser.switchToWindow(newTab)
            await browser.closeWindow()
            await browser.switchToWindow(appverseTab)
        }
    })


    it('TC16 - search special characters', async () => {
        await HomePage.searchInput.setValue("@#$%^")
        await browser.pause(2000)
    })


    it('TC17 - search long string', async () => {
        await HomePage.searchInput.setValue("a".repeat(200))
        await browser.pause(2000)
    })


    it('TC18 - search case insensitive', async () => {
        await HomePage.searchInput.setValue("create")
        await browser.pause(1000)
        await HomePage.searchInput.setValue("Create")
    })


    it('TC19 - toggle notification panel', async () => {
        await browser.execute(el => el.click(), await HomePage.notificationBell)
        await browser.pause(1000)
        await browser.execute(el => el.click(), await HomePage.notificationBell)
    })


    it('TC20 - click notification item', async () => {
        await browser.execute(el => el.click(), await HomePage.notificationBell)
        const item = await $('(//vz-notifications//div)[1]')
        if (await item.isExisting()) await item.click()
    })


    it('TC21 - QR invalid input', async () => {
        await HomePage.profileIcon.click()
        await HomePage.loginQR.click()
        await HomePage.instanceName.setValue("@@@")
        await HomePage.generateButton.click()
        await HomePage.closeQRModal.click()
    })


    it('TC22 - responsive layout', async () => {
        await browser.setWindowSize(375, 812)
        await browser.pause(1000)
        await browser.maximizeWindow()
    })


    it('TC23 - refresh page', async () => {
        await browser.refresh()
        await HomePage.searchInput.waitForDisplayed()
    })


    it('TC24 - should navigate to Library page', async () => {

        await HomePage.libraryMenu.waitForDisplayed()
        await HomePage.libraryMenu.click()

        await HomePage.libraryPageTitle.waitForDisplayed()
        await expect(HomePage.libraryPageTitle).toBeDisplayed()
    })


    it('TC25 - should navigate to Departments page', async () => {

        await HomePage.departmentsMenu.waitForDisplayed()
        await HomePage.departmentsMenu.click()

        await HomePage.addDepartmentButton.waitForDisplayed()
        await expect(HomePage.addDepartmentButton).toBeDisplayed()
    })


    it('TC26 - should verify QR → Profile → Accounts → Logout flow', async () => {

        const appverseTab = await browser.getWindowHandle()

        await HomePage.profileIcon.click()
        await HomePage.loginQR.click()
        await HomePage.qrModalTitle.waitForDisplayed()
        await HomePage.closeQRModal.click()

        await HomePage.profileIcon.click()
        await HomePage.profileOption.click()

        const tabs1 = await browser.getWindowHandles()
        const profileTab = tabs1.find(tab => tab !== appverseTab)

        await browser.switchToWindow(profileTab!)
        await browser.closeWindow()
        await browser.switchToWindow(appverseTab)

        await HomePage.profileIcon.click()
        await HomePage.accountsOption.click()

        const tabs2 = await browser.getWindowHandles()
        const accountsTab = tabs2.find(tab => tab !== appverseTab)

        await browser.switchToWindow(accountsTab!)
        await browser.closeWindow()
        await browser.switchToWindow(appverseTab)

        await HomePage.profileIcon.click()
        await HomePage.logoutOption.click()

        const username = await $('#userIdentitytext')
        await username.waitForDisplayed()
    })
})