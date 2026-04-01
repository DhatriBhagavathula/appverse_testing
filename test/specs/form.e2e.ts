import LoginPage from '../pageobjects/login.page'
import DashboardPage from '../pageobjects/dashboard.page'
import CreateCardPage from '../pageobjects/cards.page'
import FolderPage from '../pageobjects/folder.page'
import FormPage from '../pageobjects/form.page'

describe('FORM — E2E COVERAGE', () => {

    let cardName: string

    before(async () => {

        await LoginPage.open()

        await LoginPage.login(
            "dhatribhs",
            "Dhatri@2417"
        )

        await DashboardPage.clickSeeMore()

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

    it('TC01 - Cancel XLS Form Creation', async () => {

        const name = "AutoXLS_" + Date.now()

        await FormPage.cancelXlsForm(name)
    })

    it('TC02 - Create Builder Form', async () => {

        const name = "AutoBuilder_" + Date.now()

        await FormPage.createBuilderForm(name)

        await expect(FormPage.formCard(name)).toBeDisplayed()
    })

    it('TC03 - Create XLS Form with upload', async () => {

        const name = "AutoXLSUpload_" + Date.now()

        await FormPage.createXlsForm(
            name,
            "./test/data/sample.xlsx"
        )

        await expect(FormPage.formCard(name)).toBeDisplayed()
    })

    it('TC04 - Empty title validation', async () => {

        await FormPage.openCreateFormPopup()

        await FormPage.createBtn.click()

        if (await FormPage.cancelBtn.isDisplayed().catch(() => false)) {
            await FormPage.cancelBtn.click()
        }

        await FormPage.createFormBtn.waitForDisplayed({ timeout: 60000 })
    })

    it('TC05 - Navigation: User Allocation ↔ My Space', async () => {
        
        await FormPage.goToUserAllocation()

        await expect(FormPage.userAllocationTab).toBeDisplayed()

        await FormPage.goToMySpace()

        await expect(FormPage.mySpaceTab).toBeDisplayed()
    })

    it('TC06 - E2E: Create XLS Form → Open Allocation → Back', async () => {
        
        const name = "AutoXLS_E2E_" + Date.now()
        await FormPage.createXlsForm(
            name,
            "./test/data/sample.xlsx")

        await FormPage.openFormAllocation(name)

        await expect(FormPage.allocateBtn).toBeDisplayed()

        await FormPage.goBackFromAllocation()

        await expect(FormPage.formCard(name)).toBeDisplayed()

    })
})