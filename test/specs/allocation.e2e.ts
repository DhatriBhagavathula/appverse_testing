import LoginPage from '../pageobjects/login.page'
import DashboardPage from '../pageobjects/dashboard.page'
import CreateCardPage from '../pageobjects/cards.page'
import FolderPage from '../pageobjects/folder.page'
import FormPage from '../pageobjects/formbuilder.page'

describe('APPVERSE — GEN AI FORM FLOW (E2E)', () => {

    let cardName: string
    let formName: string

    before(async () => {

        await LoginPage.open()
        await LoginPage.login("dhatri", "Dhatri@24")

        await DashboardPage.clickSeeMore()

        cardName = "ZenaAI_Card_" + Date.now()

        await CreateCardPage.createCard(
            cardName,
            "ZenaAI Card"
        )

        await FolderPage.waitForCardInGrid(cardName)
        await FolderPage.openCard(cardName)

        formName = "GenAI_Form_" + Date.now()
        await FormPage.createBuilderForm(formName)
    })

    it('TC-ALC-001 — Allocations', async () => {
        await FormPage.addTextFieldAndValidate("text_" + Date.now(),"Auto Label","Auto Display")
        await FormPage.allocateFormToUserAndVerify()
    })

    it('TC-ALC-002 - Select Allocation → Configure General Permission → Save', async () => {
        await FormPage.configureAllocationPermission()
    })

    it('TC-ALC-003 - Allocation → View Permission → Select Own Records → Save', async () => {
        await FormPage.configureViewPermissionScope()
    })

    it('TC-ALC-004 - Allocation → Edit Permission → Select Own Records → Save', async () => {
        await FormPage.editPermissionOwnRecords()
    })

    it('TC-ALC-005 - Offline Sync → Select Own Records → Save', async () => {
        await FormPage.setOfflineSyncOwnRecordsScope()
    })

    it('TC-ALC-006 - Field Properties → Save', async () => {
        await FormPage. setFieldPropertyAutoDisplayEditableTrue()
    })

})