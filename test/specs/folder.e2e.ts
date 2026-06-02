import LoginPage from '../pageobjects/login.page'
import DashboardPage from '../pageobjects/dashboard.page'
import CreateCardPage from '../pageobjects/cards.page'
import FolderPage from '../pageobjects/folder.page'

describe('FOLDER — E2E COVERAGE', () => {

    let cardName: string

    before(async () => {

        await LoginPage.open()

        await LoginPage.login(
            "dhatri",
            "Dhatri@24"
        )

        await DashboardPage.clickSeeMore()

        cardName = "AutoCard_" + Date.now()

        await CreateCardPage.createCard(
            cardName,
            "Automation Card"
        )

        await FolderPage.waitForCardInGrid(cardName)

        await FolderPage.openCard(cardName)
    })


    // ================= TC-FOLDER-001 =================

    it('TC-FOLDER-001 - Create folder successfully', async () => {

        const folderName = "Auto_" + Date.now()

        await FolderPage.createFolder(
            folderName,
            "Automation Folder"
        )

        await expect(
            FolderPage.folderTitle(folderName)
        ).toBeDisplayed()
    })


    // ================= TC-FOLDER-002 =================

    it('TC-FOLDER-002 - Cancel folder creation', async () => {

        const folderName = "CancelFolder_" + Date.now()

        await FolderPage.openCreateFolderPopup()

        await FolderPage.folderNameInput.setValue(folderName)

        await FolderPage.cancelBtn.click()

        await expect(
            FolderPage.folderTitle(folderName)
        ).not.toBeDisplayed()
    })


    // ================= TC-FOLDER-003 =================

    it('TC-FOLDER-003 - Empty folder name', async () => {

        await FolderPage.openCreateFolderPopup()

        await FolderPage.createBtn.click()

        await browser.pause(500)

        if (await FolderPage.cancelBtn.isDisplayed().catch(() => false)) {

            await FolderPage.cancelBtn.click()
        }

        await expect(
            FolderPage.folderNameInput
        ).not.toBeDisplayed()
    })


    // ================= TC-FOLDER-004 =================

    it('TC-FOLDER-004 - Duplicate folder name', async () => {

        const name = "DuplicateFolder"

        await FolderPage.createFolder(name, "First")

        await FolderPage.createFolder(name, "Second")

        await expect(
            FolderPage.folderTitle(name)
        ).toBeDisplayed()
    })


    // ================= TC-FOLDER-005 =================

    it('TC-FOLDER-005 - Very long folder name', async () => {

        const name = "A".repeat(200)

        await FolderPage.openCreateFolderPopup()

        await FolderPage.folderNameInput.setValue(name)

        await FolderPage.createBtn.click()

        await browser.pause(500)

        const isCancelVisible =
            await FolderPage.cancelBtn
                .isDisplayed()
                .catch(() => false)

        if (isCancelVisible) {

            await FolderPage.cancelBtn.click()

            await expect(
                FolderPage.folderNameInput
            ).not.toBeDisplayed()

        } else {

            await expect(
                FolderPage.folderTitle(name)
            ).toBeDisplayed()
        }
    })


    // ================= TC-FOLDER-006 =================

    it('TC-FOLDER-006 - Special characters in folder name', async () => {

        const name = "Folder_@#$%_" + Date.now()

        await FolderPage.createFolder(
            name,
            "Special Test"
        )

        await expect(
            FolderPage.folderTitle(name)
        ).toBeDisplayed()
    })


    // ================= TC-FOLDER-007 =================

    it('TC-FOLDER-007 - Verify Folder Reflection After Refresh', async () => {

        const folderName = "RefreshFolder_" + Date.now()

        await FolderPage.createFolder(
            folderName,
            "Refresh Validation"
        )

        await expect(
            FolderPage.folderTitle(folderName)
        ).toBeDisplayed()

        await browser.refresh()

        await browser.pause(3000)

        await expect(
            FolderPage.folderTitle(folderName)
        ).toBeDisplayed()
    })


    // ================= TC-FOLDER-008 =================

    it('TC-FOLDER-008 Verify Favorite Reflection After Refresh', async () => {

        const folderName = "F" + Date.now()

        await FolderPage.createFolder(
            folderName,
            "Favorite Validation"
        )

        const folderCard = await $(
            `//*[text()='${folderName}']
            /ancestor::div[contains(@class,'card')]`
        )

        await folderCard.waitForDisplayed()

        const favBtn = await $(
            `//*[text()='${folderName}']
            /ancestor::div[contains(@class,'card')]
            //button[contains(@class,'favorite-btn')]`
        )

        await favBtn.waitForClickable()

        await browser.execute((el) => {
            el.click()
        }, await favBtn)

        await browser.pause(2000)

        const homeBtn = await $(
            '//button[.//div[normalize-space()="Home"]]'
        )

        await homeBtn.waitForClickable()

        await homeBtn.click()

        await browser.pause(2000)

        const favoriteFolder = await $(
            `//div[contains(@class,"quick-nav-container")]
            //*[contains(text(),"${folderName}")]`
        )

        await favoriteFolder.waitForDisplayed({
            timeout: 10000
        })

        await expect(favoriteFolder).toBeDisplayed()

        await browser.refresh()

        await browser.pause(2000)

        const favoriteAfterRefresh = await $(
            `//div[contains(@class,"quick-nav-container")]
            //*[contains(text(),"${folderName}")]`
        )

        await favoriteAfterRefresh.waitForDisplayed({
            timeout: 10000
        })

        const folderNameAfterRefresh =
            await favoriteAfterRefresh.getText()

        await expect(folderNameAfterRefresh)
            .toBe(folderName)

        console.log(
            `Favorite persisted after refresh: ${folderNameAfterRefresh}`
        )

        console.log(
            'Favorite folder verified in Home page'
        )

    })

})