class HomePage {

    // ================= SECTIONS =================
    get welcomeBanner() {
        return $("//*[contains(text(),'Welcome back')]")
    }

    get favourites() {
        return $("//*[contains(text(),'Favourites')]")
    }

    get tasksNotifications() {
        return $("//*[contains(text(),'Your Tasks')]")
    }

    get reminders() {
        return $("//*[contains(text(),'Reminders')]")
    }

    get announcements() {
        return $("//*[contains(text(),'Announcements')]")
    }

    get recentActivities() {
        return $("//*[contains(text(),'Recent Activities')]")
    }

    get didYouKnow() {
        return $("//*[contains(text(),'Did you Know')]")
    }

    get whyAppverse() {
        return $("//*[contains(text(),'Why Appverse')]")
    }

    get resources() {
        return $("//*[contains(text(),'Resources')]")
    }

    get resourceCards() {
        return $$('.resource-box')
    }


    // ================= SEARCH =================
    get searchInput() {
        return $('input[placeholder="Search"]')
    }


    // ================= NOTIFICATIONS =================
    get notificationBell() {
        return $('.pi-bell')
    }

    get notificationPanel() {
        return $('vz-notifications')
    }

    get markAllAsRead() {
        return $('//*[text()="Mark all as read"]')
    }

    get deleteAll() {
        return $('//*[text()="Delete all"]')
    }

    get noNotifications() {
        return $('//*[contains(text(),"No Notifications")]')
    }

    get firstNotification() {
        return $('(//vz-notifications//div)[1]')
    }


    // ================= FEED =================
    get feedDropdown() {
        return $('span[aria-haspopup="listbox"]')
    }

    get analyticsOption() {
        return $('//li[@aria-label="Analytics Dashboard"]')
    }

    get myFeedOption() {
        return $('//li[@aria-label="My Feed"]')
    }

    get dashboardNotFound() {
        return $('//div[contains(text(),"Dashboard Not Found")]')
    }

    get switchToMyFeed() {
        return $('//button[contains(.,"Switch to My Feed")]')
    }


    // ================= NAVIGATION =================
    get libraryMenu() {
        return $('//button[contains(.,"Library")]')
    }

    get departmentsMenu() {
        return $('//button[contains(.,"Departments")]')
    }

    get settingsMenu() {
        return $('//button[contains(.,"Settings")]')
    }

    get libraryPageTitle() {
        return $('//div[contains(text(),"Library")]')
    }

    get addDepartmentButton() {
        return $('//button[contains(.,"Add Department")]')
    }

    get homeBreadcrumb() {
        return $('//span[text()="Home"]')
    }


    // ================= PROFILE =================
    get profileIcon() {
        return $('div.circle.overflow-hidden')
    }

    get loginQR() {
        return $('//li[@aria-label="Login QR Code"]')
    }

    get profileOption() {
        return $('//li[@aria-label="Profile"]')
    }

    get accountsOption() {
        return $('//li[@aria-label="Accounts"]')
    }

    get logoutOption() {
        return $('//li[@aria-label="Log out"]')
    }

    get profileName() {
        return $('//div[contains(@class,"name-and-role")]//div[1]')
    }

    get welcomeBannerText() {
        return $('//div[contains(@class,"main-text")]')
    }


    // ================= QR MODAL =================
    get qrModalTitle() {
        return $('//span[contains(text(),"App Login QR Code")]')
    }

    get qrImage() {
        return $('//div[@class="qrcode"]//img')
    }

    get downloadQRButton() {
        return $('//button[contains(.,"Download QR")]')
    }

    get generateButton() {
        return $('//button[contains(.,"Generate")]')
    }

    get cancelButton() {
        return $('//button[contains(.,"Cancel")]')
    }

    get closeQRModal() {
        return $('button.p-sidebar-close')
    }

    get instanceName() {
        return $('input[placeholder="AppVerse Test"]')
    }

    get appStoreBadge() {
        return $('img[alt="App Store"]')
    }

    get googlePlayBadge() {
        return $('img[alt="Play Store"]')
    }

    get switchApp() {
        return $('//li[@aria-label="Switch App"]')
    }

    get analytics() {
        return $('//li[@aria-label="Analytics"]')
    }

    get accounts() {
        return $('//li[@aria-label="Accounts"]')
    }

    get roleText() { 
        return $('div.role') 
    }

    get switchTenant() { 
        return $('li[aria-label="Switch Tenant"]') 
    }

    get ihsanOrg() {
        return $('//span[text()="Ihsan Org"]/ancestor::div[contains(@class,"menu-item-content")]')
    }

    get viewzenlabs() {
        return $('//span[text()="Viewzenlabs"]/ancestor::div[contains(@class,"menu-item-content")]')
    }

    get yesBtn() { 
        return $('//button[normalize-space()="Yes"]') 
    }

    get cancelBtn() { 
        return $('//button[normalize-space()="Cancel"]') 
    }


    async switchTenantDynamically() {
        
        const currentRole = (await this.roleText.getText()).trim()
        
        await this.profileIcon.waitForClickable({ timeout: 10000 })
        await this.profileIcon.click()

        await this.switchTenant.waitForDisplayed({ timeout: 10000 })
        await this.switchTenant.moveTo()

        if (currentRole.includes('Creator')) {
            
            const view = await this.viewzenlabs
            await browser.execute((e) => e.click(), view)
            await this.yesBtn.waitForClickable({ timeout: 10000 })
            await this.yesBtn.click()
            await browser.waitUntil(async () =>
                (await this.roleText.getText()).includes('Owner'))
        } 
        
        else {
            
            const ihsan = await this.ihsanOrg
            await browser.execute((e) => e.click(), ihsan)

            await this.yesBtn.waitForClickable({ timeout: 10000 })
            await this.yesBtn.click()

            await browser.waitUntil(async () =>
                (await this.roleText.getText()).includes('Creator'))
        }
    }

    async switchToApp(appName: string) {
        
        const windowsBefore = await browser.getWindowHandles()

        await this.profileIcon.waitForClickable({ timeout: 10000 })
        await this.profileIcon.click()

        await this.switchApp.waitForClickable({ timeout: 10000 })
        await this.switchApp.moveTo()

        await this.switchApp.click()
        await browser.pause(300)
        await this.switchApp.click()

        const app = await $(`//span[normalize-space()="${appName}"]`)

        await app.waitForDisplayed({ timeout: 15000 })
        await app.scrollIntoView()

        await browser.execute((el) => el.click(), app)

        await browser.waitUntil(async () => {
            const windowsAfter = await browser.getWindowHandles()
            return windowsAfter.length > windowsBefore.length
        }, { timeout: 15000 })

        const windowsAfter = await browser.getWindowHandles()
        const newTab = windowsAfter.find(w => !windowsBefore.includes(w))

        await browser.switchToWindow(newTab!)
    }

    get profileIcons() {
        return $('//div[contains(@class,"profile-image")]')
    }

    get logoutBtn() {
        return $('//li[@aria-label="Log out"]//div[contains(@class,"menu-item-content")]')
    }

    async logout() {
        
        await this.profileIcon.waitForClickable({ timeout: 20000 })
        await this.profileIcon.click()

        const logout = await this.logoutBtn
        await logout.waitForDisplayed({ timeout: 20000 })

        await browser.execute(el => el.click(), logout)

        await browser.waitUntil(
            async () => (await browser.getUrl()).includes('login'),
            {timeout: 20000,timeoutMsg: 'Logout failed'}
        )
    }


    
}

export default new HomePage()
