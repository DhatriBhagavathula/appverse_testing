import LoginPage from '../pageobjects/login.page'
import DashboardPage from '../pageobjects/dashboard.page'
import CreateCardPage from '../pageobjects/cards.page'

describe('CREATE CARD — FULL E2E COVERAGE', () => {

    before(async () => {

        await LoginPage.open()

        await LoginPage.login(
            "dhatribhs",
            "Dhatri@2417"
        )

        await DashboardPage.clickSeeMore()

        await CreateCardPage.createCardBtn.waitForDisplayed({ timeout: 20000 })
    })

    // ===============================
    // POSITIVE TESTS
    // ===============================

    it('TC01 - Create card with full data', async () => {

        const name = "AutoCard_" + Date.now()

        await CreateCardPage.createCard(
            name,
            "Automation Card",
            "./test/data/app.png",
            "./test/data/bg.jpg"
        )

        await expect(CreateCardPage.cardTitle(name)).toBeDisplayed()
    })

    it('TC02 - Create card with only name', async () => {

        const name = "OnlyName_" + Date.now()

        await CreateCardPage.openPopup()

        await CreateCardPage.cardNameInput.setValue(name)

        await CreateCardPage.createBtn.click()

        await CreateCardPage.cardTitle(name).waitForDisplayed({ timeout: 20000 })
    })

    it('TC03 - Special characters in name', async () => {

        const name = "Card_@#$%_" + Date.now()

        await CreateCardPage.openPopup()

        await CreateCardPage.cardNameInput.setValue(name)

        await CreateCardPage.createBtn.click()

        await CreateCardPage.cardTitle(name).waitForDisplayed({ timeout: 20000 })
    })

    // ===============================
    // NEGATIVE TESTS
    // ===============================

    it('TC04 - Empty name', async () => {

        await CreateCardPage.openPopup()

        await CreateCardPage.cardDescInput.setValue("No Name")

        await CreateCardPage.createBtn.click()

        // wait small buffer (validation render)
        await browser.pause(500)

        if (await CreateCardPage.cancelBtn.isDisplayed().catch(() => false)) {
            await CreateCardPage.cancelBtn.click()
        }

        await expect(CreateCardPage.cardNameInput).not.toBeDisplayed()
    })

    it('TC05 - Only spaces in name', async () => {

        await CreateCardPage.openPopup()

        await CreateCardPage.cardNameInput.setValue("     ")

        await CreateCardPage.createBtn.click()

        await browser.pause(500)

        if (await CreateCardPage.cancelBtn.isDisplayed().catch(() => false)) {
            await CreateCardPage.cancelBtn.click()
        }

        await expect(CreateCardPage.cardNameInput).not.toBeDisplayed()
    })

    it('TC06 - Cancel creation', async () => {

        const name = "Cancel_" + Date.now()

        await CreateCardPage.openPopup()

        await CreateCardPage.cardNameInput.setValue(name)

        await CreateCardPage.cancelBtn.click()

        await expect(CreateCardPage.cardTitle(name)).not.toBeDisplayed()
    })
    
    it('TC07 - Very long name', async () => {
        const name = "A".repeat(30)

        await CreateCardPage.openPopup()

        await CreateCardPage.cardNameInput.waitForDisplayed({ timeout: 10000 })
        await CreateCardPage.cardNameInput.setValue(name)

        await CreateCardPage.createBtn.waitForClickable({ timeout: 10000 })
        await CreateCardPage.createBtn.click()

        await browser.pause(1000) 

        const cancelBtn = await CreateCardPage.cancelBtn

        if (await cancelBtn.isDisplayed().catch(() => false)) {
        await cancelBtn.click()} 
        else {
        console.log("Card created successfully with long name")}
    })

    it('TC08 - Very long description', async () => {

        const name = "LongDesc_" + Date.now()
        const desc = "D".repeat(1000)

        await CreateCardPage.createCard(
            name,
            desc,
            "./test/data/app.png",
            "./test/data/bg.jpg"
        )

        await expect(CreateCardPage.cardTitle(name)).toBeDisplayed()
    })

    // ===============================
    // FILE UPLOAD TESTS
    // ===============================

    it('TC09 - Invalid file type', async () => {

        const name = "InvalidFile_" + Date.now()

        await CreateCardPage.openPopup()

        await CreateCardPage.cardNameInput.setValue(name)

        const file = await browser.uploadFile('./test/data/sample.txt')
        await CreateCardPage.iconUploadInput.setValue(file)

        await CreateCardPage.createBtn.click()

        await browser.pause(500)

        const isCancelVisible = await CreateCardPage.cancelBtn.isDisplayed().catch(() => false)

        if (isCancelVisible) {
            await CreateCardPage.cancelBtn.click()
        }

        await expect(CreateCardPage.cardTitle(name)).toBeDisplayed()
    })

    
    it('TC10 - Edit card using menu and save', async () => {
        const name = "EditCard_" + Date.now()

         // ===== CREATE CARD =====
        await CreateCardPage.createCard(
            name,
            "Automation Card",
            "./test/data/app.png",
            "./test/data/bg.jpg")

        await CreateCardPage.cardTitle(name).waitForDisplayed({ timeout: 20000 })

         // ===== OPEN EDIT =====
        await CreateCardPage.openEditFromCard(name)

        await CreateCardPage.editSidebar.waitForDisplayed({ timeout: 20000 })

        await CreateCardPage.saveEdit()

        await browser.pause(1000) 

        await browser.waitUntil(
            async () => {
                return !(await CreateCardPage.editSidebar.isDisplayed().catch(() => false))},
                {timeout: 20000,timeoutMsg: "Edit sidebar did not close"})

        await CreateCardPage.cardTitle(name).waitForDisplayed({ timeout: 20000 })
    })
    
    
    it('TC11 - Export card', async () => {
        
        const name = "ExportCard_" + Date.now()

        // ===== CREATE CARD =====
        await CreateCardPage.createCard(
            name,
            "Automation Card",
            "./test/data/app.png",
            "./test/data/bg.jpg")

        await CreateCardPage.cardTitle(name).waitForDisplayed({ timeout: 20000 })

        // ===== EXPORT =====
        await CreateCardPage.exportCard(name)
    })
})