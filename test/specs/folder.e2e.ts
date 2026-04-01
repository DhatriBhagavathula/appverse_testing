import LoginPage from '../pageobjects/login.page'
import DashboardPage from '../pageobjects/dashboard.page'
import CreateCardPage from '../pageobjects/cards.page'
import FolderPage from '../pageobjects/folder.page'

describe('FOLDER — E2E COVERAGE', () => {

    let cardName: string

    before(async () => {

        await LoginPage.open()

        await LoginPage.login(
            "dhatribhs",
            "Dhatri@2417"
        )

        await DashboardPage.clickSeeMore()

        // create card first
        cardName = "AutoCard_" + Date.now()

        await CreateCardPage.createCard(
            cardName,
            "Automation Card",
            "./test/data/app.png",
            "./test/data/bg.jpg"
        )

        await FolderPage.waitForCardInGrid(cardName)
        await FolderPage.openCard(cardName)
    })

    // ===============================
    // POSITIVE
    // ===============================

    it('TC01 - Create folder successfully', async () => {

        const folderName = "AutoFolder_" + Date.now()

        await FolderPage.createFolder(
            folderName,
            "Automation Folder"
        )

        await expect(FolderPage.folderTitle(folderName)).toBeDisplayed()
    })

    it('TC02 - Cancel folder creation', async () => {

        const folderName = "CancelFolder_" + Date.now()

        await FolderPage.openCreateFolderPopup()

        await FolderPage.folderNameInput.setValue(folderName)

        await FolderPage.cancelBtn.click()

        await expect(FolderPage.folderTitle(folderName)).not.toBeDisplayed()
    })

    // ===============================
    // NEGATIVE
    // ===============================

    it('TC03 - Empty folder name', async () => {

        await FolderPage.openCreateFolderPopup()

        await FolderPage.createBtn.click()

        await browser.pause(500)

        if (await FolderPage.cancelBtn.isDisplayed().catch(() => false)) {
            await FolderPage.cancelBtn.click()
        }

        await expect(FolderPage.folderNameInput).not.toBeDisplayed()
    })

    it('TC04 - Duplicate folder name', async () => {

        const name = "DuplicateFolder"

        await FolderPage.createFolder(name, "First")
        await FolderPage.createFolder(name, "Second")

        await expect(FolderPage.folderTitle(name)).toBeDisplayed()
    })


    it('TC05 - Very long folder name', async () => {
        
        const name = "A".repeat(200)

        await FolderPage.openCreateFolderPopup()

        await FolderPage.folderNameInput.setValue(name)

        await FolderPage.createBtn.click()

        await browser.pause(500)

        const isCancelVisible = await FolderPage.cancelBtn.isDisplayed().catch(() => false)

        if (isCancelVisible) {
        // popup still open → validation case
          await FolderPage.cancelBtn.click()
          await expect(FolderPage.folderNameInput).not.toBeDisplayed()} 
        else {
        // popup closed → created case
          await expect(FolderPage.folderTitle(name)).toBeDisplayed()}
    })
    

    it('TC06 - Special characters in folder name', async () => {

        const name = "Folder_@#$%_" + Date.now()

        await FolderPage.createFolder(name, "Special Test")

        await expect(FolderPage.folderTitle(name)).toBeDisplayed()
    })

})