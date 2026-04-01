class HomePage {

    // ================= SECTIONS =================
    get welcomeBanner() {
        return $("//*[contains(text(),'Welcome back')]")
    }

    get quickNavigations() {
        return $("//*[contains(text(),'Quick navigations')]")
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
        return $('//button[contains(.,"Login QR Code")]')
    }

    get profileOption() {
        return $('//button[contains(.,"Profile")]')
    }

    get accountsOption() {
        return $('//button[contains(.,"Accounts")]')
    }

    get logoutOption() {
        return $('//button[contains(.,"Log out")]')
    }

    get profileName() {
        return $('//div[contains(@class,"name-and-role")]//div[1]')
    }

    get welcomeBannerText() {
        return $('//div[contains(@class,"main-text")]')
    }


    // ================= QR MODAL =================
    get qrModalTitle() {
        return $('//div[contains(text(),"App Login QR Code")]')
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
        return $$('input.p-inputtext')[1]
    }

    get appStoreBadge() {
        return $('img[alt="App Store"]')
    }

    get googlePlayBadge() {
        return $('img[alt="Play Store"]')
    }

}

export default new HomePage()