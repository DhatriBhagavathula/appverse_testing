import LoginPage from '../pageobjects/login.page'
import DashboardPage from '../pageobjects/dashboard.page'
import CreateCardPage from '../pageobjects/cards.page'
import FolderPage from '../pageobjects/folder.page'
import FormPage from '../pageobjects/fill.page'

describe('APPVERSE — GEN AI FORM FLOW (E2E)', () => {

    let cardName: string
    let formName: string

    before(async () => {

        // Login
        await LoginPage.open()
        await LoginPage.login("dhatribhs", "Dhatri@2417")

        // Navigate to Apps
        await DashboardPage.clickSeeMore()

        // Create Card
        cardName = "GenAI_Card_" + Date.now()

        await CreateCardPage.createCard(
            cardName,
            "GenAI Card",
            "./test/data/app.png",
            "./test/data/bg.jpg"
        )

        // Open Card
        await FolderPage.waitForCardInGrid(cardName)
        await FolderPage.openCard(cardName)

        //  Create Form
        formName = "GenAI_Form_" + Date.now()
        await FormPage.createBuilderForm(formName)
    })

    it('TC26 — Generate Form Using GenAI + Delete', async () => {
        
        await FormPage.generateFormUsingAI("Phone number : Integer")

        const field = await $('//*[contains(text(),"Phone number")]')
        await expect(field).toBeDisplayed()

        await FormPage.deleteFormAndConfirm()
    })

})