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

    it('TC-FORM-001 - Cancel XLS Form Creation', async () => {

        const name = "AutoXLS_" + Date.now()

        await FormPage.cancelXlsForm(name)
    })


    it('TC-FORM-002 - Create Builder Form', async () => {

        const name = "AutoBuilder_" + Date.now()

        await FormPage.createBuilderForm(name)

        await expect(FormPage.formCard(name)).toBeDisplayed()

        await browser.refresh()

        await browser.pause(2000)

        await expect(FormPage.formCard(name)).toBeDisplayed()
    })


    it('TC-FORM-003 - Create XLS Form with upload', async () => {

        const name = "AutoXLSUpload_" + Date.now()

        await FormPage.createXlsForm(
            name,
            "./test/data/sample.xlsx"
        )

        await expect(FormPage.formCard(name)).toBeDisplayed()
    })


    it('TC-FORM-004 - Empty title validation', async () => {

        await FormPage.openCreateFormPopup()

        await FormPage.createBtn.click()

        if (await FormPage.cancelBtn.isDisplayed().catch(() => false)) {
            await FormPage.cancelBtn.click()
        }

        await FormPage.createFormBtn.waitForDisplayed({ timeout: 60000 })
    })


    it('TC-FORM-005 - Navigation: User Allocation ↔ My Space', async () => {
        
        await FormPage.goToUserAllocation()

        await expect(FormPage.userAllocationTab).toBeDisplayed()

        await FormPage.goToMySpace()

        await expect(FormPage.mySpaceTab).toBeDisplayed()
    })


    it('TC-FORM-006 - E2E: Create XLS Form → Open Allocation → Back', async () => {
        
        const name = "AutoXLS_E2E_" + Date.now()
        await FormPage.createXlsForm(
            name,
            "./test/data/sample.xlsx")

        await FormPage.openFormAllocation(name)

        await expect(FormPage.allocateBtn).toBeDisplayed()

        await FormPage.goBackFromAllocation()

        await expect(FormPage.formCard(name)).toBeDisplayed()

    })
    

    it('TC-FORM-007 - Verify Special Characters in Form Title', async () => {
        
        const name = "@#$%"

        await FormPage.openCreateFormPopup()

        await FormPage.titleInput.setValue(name)

        const validationMsg = await $('//*[contains(text(),"Special characters not allowed")]')

        await validationMsg.waitForDisplayed()

        await expect(validationMsg).toBeDisplayed()

        console.log('Special character validation verified')

        await FormPage.cancelBtn.click()

    })

})