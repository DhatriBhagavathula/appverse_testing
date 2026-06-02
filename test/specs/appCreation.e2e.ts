import LoginPage from '../pageobjects/login.page'
import DashboardPage from '../pageobjects/dashboard.page'
import CreateCardPage from '../pageobjects/cards.page'

describe('CREATE CARD — FULL E2E COVERAGE', () => {

    before(async () => {

        await LoginPage.open()

        await LoginPage.login(
            "dhatri",
            "Dhatri@24"
        )

        await DashboardPage.clickSeeMore()

        await CreateCardPage.createCardBtn.waitForDisplayed({
            timeout: 20000
        })
    })

    // ================= TC-APP-001 =================

    it('TC-APP-001 - Create card with full data', async () => {

        const name = "AutoCard_" + Date.now()

        await CreateCardPage.createCard(
            name,
            "Automation Card"
        )

        await expect(
            CreateCardPage.cardTitle(name)
        ).toBeDisplayed()

        await CreateCardPage.exportCard(name)

        await CreateCardPage.deleteCreatedApp(name)
    
    })

    // ================= TC-APP-002 =================

    it('TC-APP-002 - Create card with only name', async () => {

        const name = "OnlyName_" + Date.now()

        await CreateCardPage.openPopup()

        await CreateCardPage.cardNameInput.setValue(name)

        await CreateCardPage.createBtn.click()

        await CreateCardPage.cardTitle(name)
            .waitForDisplayed({ timeout: 20000 })

        // ===== DELETE CREATED APP =====
        await CreateCardPage.deleteCreatedApp(name)
        
    })

    // ================= TC-APP-003 =================

    it('TC-APP-003 - Special characters in name', async () => {

        const name = "Card_@#$%_" + Date.now()

        await CreateCardPage.openPopup()

        await CreateCardPage.cardNameInput.setValue(name)

        await CreateCardPage.createBtn.click()

        await CreateCardPage.cardTitle(name)
            .waitForDisplayed({ timeout: 20000 })

        await CreateCardPage.deleteCreatedApp(name)
    
    })

    // ================= TC-APP-004 =================

    it('TC-APP-004 - Cancel creation', async () => {

        const name = "Cancel_" + Date.now()

        await CreateCardPage.openPopup()

        await CreateCardPage.cardNameInput.setValue(name)

        await CreateCardPage.cancelBtn.click()

        await expect(
            CreateCardPage.cardTitle(name)
        ).not.toBeDisplayed()
    })

    // ================= TC-APP-005 =================

    it('TC-APP-005 - Very long name', async () => {

        const name = "A".repeat(30)

        await CreateCardPage.openPopup()

        await CreateCardPage.cardNameInput.setValue(name)

        await CreateCardPage.createBtn.click()

        await browser.pause(2000)

        await CreateCardPage.deleteCreatedApp(name)
    
    })

    // ================= TC-APP-006 =================

    it('TC-APP-006 - Very long description', async () => {

        const name = "LongDesc_" + Date.now()

        const desc = "D".repeat(1000)

        await CreateCardPage.createCard(name, desc)

        await expect(
            CreateCardPage.cardTitle(name)
        ).toBeDisplayed()

        await CreateCardPage.deleteCreatedApp(name)
    
    })

    // ================= TC-APP-007 =================

    it('TC-APP-007 - Edit card using menu and save', async () => {

        const name = "EditCard_" + Date.now()

        await CreateCardPage.createCard(
            name,
            "Automation Card"
        )

        await CreateCardPage.openEditFromCard(name)

        await CreateCardPage.saveEdit()

        await expect(
            CreateCardPage.cardTitle(name)
        ).toBeDisplayed()

        await CreateCardPage.deleteCreatedApp(name)
    })

    // ================= TC-APP-008 =================

    it('TC-APP-008 - Verify Clone App Functionality', async () => {

        const clonedAppName = 'Custom Copy'

        await CreateCardPage.searchApp('Custom')

        await CreateCardPage.customApp
            .waitForDisplayed({ timeout: 10000 })

        await CreateCardPage.openThreeDotsMenu()

        await CreateCardPage.cloneApp()

        await CreateCardPage.searchApp(clonedAppName)

        // ===== VERIFY CLONED APP ====
        await expect(
            CreateCardPage.clonedApp(clonedAppName)
        ).toBeDisplayed()
    
    })

    // ================= TC-APP-009 =================

    it('TC-APP-009 - Verify Publish & Re-publish Option', async () => {

       await CreateCardPage.verifyPublishOrRepublish('Custom')
    })

    // ================= TC-APP-010 =================

    it('TC-APP-010 - Verify Import App Button Visibility', async () => {

        await expect(
            CreateCardPage.importAppBtn
        ).toBeDisplayed()
    })

    // ================= TC-APP-011 =================

    it('TC-APP-011 Verify Create & Publish App', async () => {
        
        const appName = `AutoCard_${Date.now()}`
        
        await CreateCardPage.createAndPublishApp(
            appName,
            'Automation Card'
        )
    })

    // ================= TC-APP-012 =================

    it('TC-APP-012 Verify App Favorite Reflection in Home Page', async () => {
        
        const searchInput = await $('input[placeholder="Search"]')
        
        await searchInput.waitForDisplayed()

        await searchInput.clearValue()

        await searchInput.setValue('Custom')
        
        const customCard = await $(`//div[contains(@class,'card')][.//div[contains(text(),'Custom')]]`)

        await customCard.waitForDisplayed()

        const favBtn = await customCard.$(`.//button[contains(@class,'favorite-btn')]`)

        await favBtn.waitForClickable()

        await favBtn.click()

        await browser.pause(2000)

        const homeBtn = await $('//button[.//div[normalize-space()="Home"]]')

        await homeBtn.waitForClickable()

        await homeBtn.click()

        await browser.pause(2000)

        const favoriteApp = await $('//div[contains(@class,"quick-nav-container")]//*[contains(text(),"Custom")]')

        await favoriteApp.waitForDisplayed({ timeout: 10000 })

        await expect(favoriteApp).toBeDisplayed()

        await browser.refresh()
        await browser.pause(2000)

        const favoriteAfterRefresh = await $('//div[contains(@class,"quick-nav-container")]//*[contains(text(),"Custom")]')
        await favoriteAfterRefresh.waitForDisplayed({ timeout: 10000 })
        const appNameAfterRefresh = await favoriteAfterRefresh.getText()
        await expect(appNameAfterRefresh).toBe('Custom')
        
        console.log(`Favorite persisted after refresh: ${appNameAfterRefresh}`)

        console.log('Favorite app verified in Home page')

    })

    // ================= TC-APP-013 ==================

    it('TC-APP-013 Verify Remove Favorite From Home Page', async () => {
        
        const homeBtn = await $('//button[.//div[normalize-space()="Home"]]')

        await homeBtn.waitForClickable()

        await homeBtn.click()

        await browser.pause(2000)

        const favoriteApp = await $('//div[contains(@class,"quick-nav-container")]//*[contains(text(),"Custom")]')

        await favoriteApp.waitForDisplayed({ timeout: 10000 })

        const removeFavBtn = await $('//i[contains(@class,"fav-star-icon")]')

        await removeFavBtn.waitForClickable({ timeout: 10000 })

        await removeFavBtn.click()

        await browser.pause(2000)

        const appsBtn = await $('//button[.//div[normalize-space()="Apps"]]')

        await appsBtn.waitForClickable()

        await appsBtn.click()

        await browser.pause(2000)

        const searchInput = await $('input[placeholder="Search"]')

        await searchInput.waitForDisplayed()

        await searchInput.clearValue()

        await searchInput.setValue('Custom')

        const customCard = await $(`//div[contains(@class,'card')][.//div[contains(text(),'Custom')]]`)

        await customCard.waitForDisplayed()

        const activeFavBtn = await customCard.$('.//button[contains(@class,"favorite-active")]')

        const isStillFavorite = await activeFavBtn
        .isExisting()
        .catch(() => false)
        
        await expect(isStillFavorite).toBe(false)
        
        console.log('Favorite removed successfully')

    })

    
})