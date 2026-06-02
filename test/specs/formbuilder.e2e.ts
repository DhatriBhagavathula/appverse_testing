import LoginPage from '../pageobjects/login.page'
import DashboardPage from '../pageobjects/dashboard.page'
import CreateCardPage from '../pageobjects/cards.page'
import FolderPage from '../pageobjects/folder.page'
import FormPage from '../pageobjects/formbuilder.page'

describe('APPVERSE — FORM BUILDER COMPLETE FLOW', () => {
let cardName: string
let formName: string

before(async () => {
await LoginPage.open()
await LoginPage.login("dhatri","Dhatri@24")
await DashboardPage.clickSeeMore()
cardName = "AutoCard_" + Date.now()
await CreateCardPage.createCard(cardName,"Automation Card",)
await FolderPage.waitForCardInGrid(cardName)
await FolderPage.openCard(cardName)
formName = "AutoForm_" + Date.now()
await FormPage.createBuilderForm(formName)
})

it('TC-FORMBUILDER-001 — TEXT Field', async () => {
await FormPage.addTextFieldAndValidate("text_" + Date.now(),"Auto Label","Auto Display")
})

it('TC-FORMBUILDER-002 — INTEGER Field', async () => {
await FormPage.addIntegerFieldAndValidate()
})

it('TC-FORMBUILDER-003 — DATE Field', async () => {
await FormPage.addDateFieldWithHint()
})

it('TC-FORMBUILDER-004 — DECIMAL Field', async () => {
await FormPage.addDecimalFieldAndValidate()
})

it('TC-FORMBUILDER-005 — Configure CHOICES', async () => {
await FormPage.configureChoices()
})

it('TC-FORMBUILDER-006 — Select One Field', async () => {
await FormPage.addSelectOneFieldAndValidate()
})

it('TC-FORMBUILDER-007 — Multi Select Field', async () => {
await FormPage.addMultiSelectFieldAndValidate()
})

it('TC-FORMBUILDER-008 - TIME Field', async () => {
await FormPage.addTimeFieldAndValidate()
})

it('TC-FORMBUILDER-009 - TIME and DATE Field', async () => {
await FormPage.addDateTimeFieldAndValidate()
})

it('TC-FORMBUILDER-010 — Repeat Group Flow', async () => {
await FormPage.addRepeatGroupFlow()
})

it('TC-FORMBUILDER-011 — Acknowledge Field', async () => {
await FormPage.addAcknowledgeField()
})

it('TC-FORMBUILDER-012 — Media Field', async () => {
await FormPage.addMediaField('audio','audioField','Audio Field')
await FormPage.addMediaField('video','videoField','Video Field')
await FormPage.addMediaField('image','imageField','Image Field')
await FormPage.addMediaField('file','fileField','File Field')
})

it('TC-FORMBUILDER-013 - Geo Fields', async () => {
await FormPage.addGeoFields()
})

it('TC-FORMBUILDER-014 — Calculate + Note Fields', async () => {
await FormPage.addCalculateAndNoteFields()
})

it('TC-FORMBUILDER-015 — Instance Name', async () => {
await FormPage.setInstanceName('${school_name}')
})

// it('TC16 — Register Dataset → Fill & Save', async () => {
//     await FormPage.registerDataset(
//         "Auto Dataset",
//         "AUTODATA_" + Date.now(),
//         "Start"
//     )
// })

it('TC-FORMBUILDER-017 — Download Excel & JSON', async () => {
await FormPage.downloadExcelAndJson()
})

it('TC-FORMBUILDER-018 - Import Form', async () => {
await FormPage.importFormFromXlsx(
        './test/data/sample.xlsx')
})

it('TC-FORMBUILDER-019 — Deploy', async () => {
await FormPage.deployFormAndMakeActive()
// await FormPage.openDataRecordsPageAndFinishTest()
})

it('TC-FORMBUILDER-020 - Undeploy → Save As Draft', async () => {
await FormPage.undeployAndSaveAsDraft()
})

it('TC-FORMBUILDER-021 Delete Form', async () => {
await FormPage.deleteFormAndVerify()
})

})