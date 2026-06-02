import LoginPage from '../pageobjects/login.page'
import DashboardPage from '../pageobjects/dashboard.page'
import AppsPage from '../pageobjects/appverse.page'
import HomePage from '../pageobjects/home.page'

describe('Appverse Home Module - Complete Automation', () => {

    before(async () => {

        await LoginPage.open()

        await LoginPage.login(
            'dhatri',
            'Dhatri@24'
        )

        await DashboardPage.clickSeeMore()

        await AppsPage.waitForAppsPage()

        await AppsPage.clickHome()

        await AppsPage.validateHomePage()

        await HomePage.searchInput.waitForDisplayed({
            timeout: 15000
        })
    })

    // =========================================================
    // TC-HOME-001
    // =========================================================

    it('TC-HOME-001 Verify Home Page Sections', async () => {

        await expect(HomePage.welcomeBanner).toBeDisplayed()

        await expect(HomePage.favourites).toBeDisplayed()

        await expect(HomePage.tasksNotifications).toBeDisplayed()

        await expect(HomePage.reminders).toBeDisplayed()

        await expect(HomePage.announcements).toBeDisplayed()

        await expect(HomePage.recentActivities).toBeDisplayed()

        await browser.execute(() => {
            window.scrollBy(0, 1200)
        })

        await expect(HomePage.didYouKnow).toBeDisplayed()

        await expect(HomePage.whyAppverse).toBeDisplayed()

        await expect(HomePage.resources).toBeDisplayed()
    })

    // =========================================================
    // TC-HOME-002
    // =========================================================

    it('TC-HOME-002 Verify Notification Panel Open', async () => {

        await HomePage.notificationBell.waitForDisplayed()

        await browser.execute(
            el => el.click(),
            await HomePage.notificationBell
        )

        await browser.pause(2000)
    })

    // =========================================================
    // TC-HOME-003
    // =========================================================

    it('TC-HOME-003 Verify Mark All As Read Functionality', async () => {

        await browser.execute(
            el => el.click(),
            await HomePage.notificationBell
        )

        const markRead =
            await $('//*[text()="Mark all as read"]')

        if (await markRead.isExisting()) {

            await markRead.click()

            await browser.pause(2000)
        }
    })

    // =========================================================
    // TC-HOME-004
    // =========================================================

    it('TC-HOME-004 Verify Delete All Notifications Functionality', async () => {

        await browser.execute(
            el => el.click(),
            await HomePage.notificationBell
        )

        const deleteAll =
            await $('//*[text()="Delete all"]')

        if (await deleteAll.isExisting()) {

            await deleteAll.click()

            await browser.pause(2000)
        }
    })

    // =========================================================
    // TC-HOME-005
    // =========================================================

    it('TC-HOME-005 Verify No Notifications Empty State', async () => {

        await browser.execute(
            el => el.click(),
            await HomePage.notificationBell
        )

        const emptyText =
            await $('//*[contains(text(),"No Notifications")]')

        if (await emptyText.isExisting()) {

            await expect(emptyText).toBeDisplayed()
        }
    })

    // =========================================================
    // TC-HOME-006
    // =========================================================

    it('TC-HOME-006 Verify Notification Persistence After Refresh', async () => {

        await HomePage.notificationBell.click()

        const notificationText =
            await HomePage.notificationPanel.getText()

        await browser.refresh()

        await HomePage.notificationBell.click()

        const refreshedText =
            await HomePage.notificationPanel.getText()

        expect(notificationText).toEqual(refreshedText)
    })

    // =========================================================
    // TC-HOME-007
    // =========================================================

    it('TC-HOME-007 Verify Username Consistency Between Banner And Profile', async () => {

        const profileName =
            await HomePage.profileName.getText()

        const bannerText =
            await HomePage.welcomeBannerText.getText()

        const bannerName = bannerText
            .replace('Welcome back,', '')
            .replace('!', '')
            .trim()

        expect(bannerName).toEqual(profileName)
    })

    // =========================================================
    // TC-HOME-008
    // =========================================================

    it('TC-HOME-008 Verify Switch To Analytics Dashboard', async () => {

        await HomePage.feedDropdown.click()

        await HomePage.analyticsOption.waitForDisplayed()

        await browser.execute(
            el => el.click(),
            await HomePage.analyticsOption
        )

        await browser.pause(3000)

        await expect(HomePage.welcomeBanner)
            .not.toBeDisplayed()
    })

    // =========================================================
    // TC-HOME-009
    // =========================================================

    it('TC-HOME-009 Verify Switch Back To My Feed', async () => {

        await HomePage.feedDropdown.click()

        await HomePage.myFeedOption.waitForDisplayed({
            timeout: 10000
        })

        await browser.execute(
            el => el.click(),
            await HomePage.myFeedOption
        )

        await browser.pause(3000)

        await expect(HomePage.welcomeBanner)
            .toBeDisplayed()
    })

    // =========================================================
    // TC-HOME-010
    // =========================================================

    it('TC-HOME-010 Verify Resource Cards Navigation', async () => {

        const parentTab =
            await browser.getWindowHandle()

        const cards =
            await HomePage.resourceCards

        for (const card of cards) {

            const beforeTabs =
                await browser.getWindowHandles()

            await card.scrollIntoView()

            await card.click()

            await browser.waitUntil(async () => {

                const afterTabs =
                    await browser.getWindowHandles()

                return afterTabs.length > beforeTabs.length

            }, {
                timeout: 10000
            })

            const afterTabs =
                await browser.getWindowHandles()

            const newTab = afterTabs.find(
                t => !beforeTabs.includes(t)
            )

            if (newTab) {

                await browser.switchToWindow(newTab)

                const currentUrl =
                    await browser.getUrl()

                expect(currentUrl)
                    .toContain('gitbook.io')

                await browser.closeWindow()

                await browser.switchToWindow(parentTab)
            }
        }
    })

    // =========================================================
    // TC-HOME-011
    // =========================================================

    it('TC-HOME-011 Verify Responsive Layout On Mobile Resolution', async () => {

        await browser.setWindowSize(375, 812)

        await expect(HomePage.searchInput)
            .toBeDisplayed()

        await browser.maximizeWindow()
    })

    // =========================================================
    // TC-HOME-012
    // =========================================================

    it('TC-HOME-012 Verify Home Page Stability After Refresh', async () => {

        await browser.refresh()

        await HomePage.searchInput.waitForDisplayed()

        await expect(HomePage.searchInput)
            .toBeDisplayed()
    })

    // =========================================================
    // TC-HOME-013
    // =========================================================

    it('TC-HOME-013 Verify Navigation To Library Page', async () => {

        await HomePage.libraryMenu.click()

        await expect(HomePage.libraryPageTitle)
            .toBeDisplayed()
    })

    // =========================================================
    // TC-HOME-014
    // =========================================================

    it('TC-HOME-014 Verify Navigation To Departments Page', async () => {

        await HomePage.departmentsMenu.click()

        await expect(HomePage.addDepartmentButton)
            .toBeDisplayed()
    })

    // =========================================================
    // TC-HOME-015
    // =========================================================

    it('TC-HOME-015 Verify Navigation To Settings Page', async () => {

        const settingsMenu =
            $('//button[contains(.,"Settings")]')

        const settingsHeader =
            $('div.text-2xl.text-gray-900.mb-4.font-semibold')

        await settingsMenu.click()

        await expect(settingsHeader)
            .toBeDisplayed()

        await AppsPage.clickHome()
    })

    // =========================================================
    // TC-HOME-016
    // =========================================================

    it('TC-HOME-016 Verify QR Modal Close Functionality', async () => {

        await HomePage.profileIcon.click()

        await HomePage.loginQR.click()

        await HomePage.closeQRModal.click()

        await expect(HomePage.qrModalTitle)
            .not.toBeDisplayed()
    })

    // =========================================================
    // TC-HOME-017
    // =========================================================

    it('TC-HOME-017 Verify UI Alignment During Browser Zoom', async () => {

        await browser.execute(() => {
            document.body.style.zoom = '80%'
        })

        await expect(HomePage.searchInput)
            .toBeDisplayed()

        await browser.execute(() => {
            document.body.style.zoom = '100%'
        })
    })

    // =========================================================
    // TC-HOME-018
    // =========================================================

    it('TC-HOME-018 Verify Long Username Display Handling', async () => {

        const name =
            await HomePage.profileName.getText()

        expect(name.length)
            .toBeGreaterThan(0)

        await expect(HomePage.profileName)
            .toBeDisplayed()
    })

    // =========================================================
    // TC-HOME-019
    // =========================================================

    it('TC-HOME-019 Verify Tenant Switch From Apps Page', async () => {

        const beforeRole =
            (await HomePage.roleText.getText()).trim()

        await HomePage.switchTenantDynamically()

        const afterRole =
            (await HomePage.roleText.getText()).trim()

        expect(afterRole)
            .not.toBe(beforeRole)
    })

    // =========================================================
    // TC-HOME-020
    // =========================================================

    it('TC-HOME-020 Verify UI Updates After Tenant Switch', async () => {

        const beforeRole =
            (await HomePage.roleText.getText()).trim()

        await HomePage.switchTenantDynamically()

        const afterRole =
            (await HomePage.roleText.getText()).trim()

        expect(afterRole)
            .not.toBe(beforeRole)
    })

    // =========================================================
    // TC-HOME-021
    // =========================================================

    it('TC-HOME-021 Verify Tenant Persistence After Refresh', async () => {

        await HomePage.switchTenantDynamically()

        const roleBefore =
            (await HomePage.roleText.getText()).trim()

        await browser.refresh()

        const roleAfter =
            (await HomePage.roleText.getText()).trim()

        expect(roleAfter)
            .toBe(roleBefore)
    })

    // =========================================================
    // TC-HOME-022
    // =========================================================

    it('TC-HOME-022 Verify App Switching From Appverse', async () => {

        const apps = [
            'Analytics',
            'Parvai',
            'Notifications'
        ]

        for (let app of apps) {

            await HomePage.profileIcon.click()

            await HomePage.switchApp.click()

            await HomePage.switchApp.click()

            const option =
                await $(`//span[normalize-space()="${app}"]`)

            await option.waitForDisplayed({
                timeout: 10000
            })

            await browser.execute(
                el => el.click(),
                option
            )

            await browser.pause(2000)

            await browser.back()

            await browser.url(
                'https://accounts.test.viewzenlabs.in/home'
            )

            await browser.pause(1000)
        }
    })

    // =========================================================
    // TC-HOME-023
    // =========================================================

    it('TC-HOME-023 Verify Navigation From Accounts To Appverse', async () => {

        await HomePage.profileIcon.waitForClickable({
            timeout: 10000
        })

        await HomePage.profileIcon.click()

        await HomePage.switchApp.waitForDisplayed({
            timeout: 10000
        })

        await HomePage.switchApp.click()

        await HomePage.switchApp.click()

        const appverse =
            await $(`//span[normalize-space()="Appverse"]`)

        await appverse.waitForDisplayed({
            timeout: 10000
        })

        await browser.execute(
            el => el.click(),
            appverse
        )

        await browser.pause(2000)
    })

    // =========================================================
    // TC-HOME-024
    // =========================================================

    it('TC-HOME-024 Verify QR Profile Accounts And Logout Flow', async () => {

        const appverseTab =
            await browser.getWindowHandle()

        await HomePage.profileIcon.click()

        await HomePage.profileOption.click()

        const tabs1 =
            await browser.getWindowHandles()

        const profileTab =
            tabs1.find(tab => tab !== appverseTab)

        await browser.switchToWindow(profileTab!)

        await browser.closeWindow()

        await browser.switchToWindow(appverseTab)

        await HomePage.profileIcon.click()

        await HomePage.accountsOption.click()

        const tabs2 =
            await browser.getWindowHandles()

        const accountsTab =
            tabs2.find(tab => tab !== appverseTab)

        await browser.switchToWindow(accountsTab!)

        await browser.closeWindow()

        await browser.switchToWindow(appverseTab)

        await HomePage.profileIcon.click()

        await HomePage.logoutOption.click()

        const username =
            await $('#userIdentitytext')

        await username.waitForDisplayed()
    })
})