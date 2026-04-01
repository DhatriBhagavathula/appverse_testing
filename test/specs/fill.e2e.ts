import LoginPage from '../pageobjects/login.page'
import DashboardPage from '../pageobjects/dashboard.page'
import CreateCardPage from '../pageobjects/cards.page'
import FolderPage from '../pageobjects/folder.page'
import FormPage from '../pageobjects/fill.page'

describe('APPVERSE — FORM BUILDER COMPLETE FLOW', () => {
let cardName: string
let formName: string

before(async () => {
await LoginPage.open()
await LoginPage.login("dhatribhs","Dhatri@2417")
await DashboardPage.clickSeeMore()
cardName = "AutoCard_" + Date.now()
await CreateCardPage.createCard(cardName,"Automation Card","./test/data/app.png","./test/data/bg.jpg")
await FolderPage.waitForCardInGrid(cardName)
await FolderPage.openCard(cardName)
formName = "AutoForm_" + Date.now()
await FormPage.createBuilderForm(formName)
})

it('TC01 — Add TEXT Field → Validate & Ready', async () => {
await FormPage.addTextFieldAndValidate("text_" + Date.now(),"Auto Label","Auto Display")
})

it('TC02 — Add INTEGER Field → Age Validation → Ready', async () => {
await FormPage.addIntegerFieldAndValidate()
})

it('TC03 — Add DATE Field → Hint → Ready', async () => {
await FormPage.addDateFieldWithHint()
})

it('TC04 — Add DECIMAL Field → Required → Ready', async () => {
await FormPage.addDecimalFieldAndValidate()
})

it('TC05 — Configure CHOICES → List + Items → Ready', async () => {
await FormPage.configureChoices()
})

it('TC06 — Add Select One Field → List of Values → Validate', async () => {
await FormPage.addSelectOneFieldAndValidate()
})

it('TC07 — Add Multi Select Field → Validate → Ready', async () => {
await FormPage.addMultiSelectFieldAndValidate()
})

it('TC08 - Add TIME Field → Configure → Validate → Ready', async () => {
await FormPage.addTimeFieldAndValidate()
})

it('TC09 - Add TIME and DATE Field → Configure → Validate → Ready', async () => {
await FormPage.addDateTimeFieldAndValidate()
})

it('TC10 — Repeat Group Flow', async () => {
await FormPage.addRepeatGroupFlow()
})

it('TC11 — Add Acknowledge Field', async () => {
await FormPage.addAcknowledgeField()
})

it('TC12 — Add Media Field', async () => {
await FormPage.addMediaField('audio','audioField','Audio Field')
await FormPage.addMediaField('video','videoField','Video Field')
await FormPage.addMediaField('image','imageField','Image Field')
await FormPage.addMediaField('file','fileField','File Field')
})

it('TC13 - Add Geo Fields', async () => {
await FormPage.addGeoFields()
})

it('TC14 — Add Calculate + Note Fields', async () => {
await FormPage.addCalculateAndNoteFields()
})

it('TC15 — Instance Name → Set & Save', async () => {
    await FormPage.setInstanceName('${school_name}')
})

it('TC16 — Register Dataset → Fill & Save', async () => {
    await FormPage.registerDataset(
        "Auto Dataset",
        "AUTODATA_" + Date.now(),
        "Start"
    )
})

it('TC17 — Download Excel & JSON', async () => {
    await FormPage.downloadExcelAndJson()
})

it('TC18 — Deploy', async () => {
await FormPage.deployFormAndMakeActive()
await FormPage.openDataRecordsPageAndFinishTest()
})

it('TC19 — Allocations', async () => {
await FormPage.allocateFormToUserAndVerify()
})

it('TC20 - Select Allocation → Configure General Permission → Save', async () => {
await FormPage.configureAllocationPermission()
})

it('TC21 - Allocation → View Permission → Select Own Records → Save', async () => {
await FormPage.configureViewPermissionScope()
})

it('TC22 - Allocation → Edit Permission → Select Own Records → Save', async () => {
await FormPage.editPermissionOwnRecords()
})

it('TC23 - Offline Sync → Select Own Records → Save', async () => {
await FormPage.setOfflineSyncOwnRecordsScope()
})

it('TC24 - Field Properties → Save', async () => {
await FormPage. setFieldPropertyAutoDisplayEditableTrue()
})

it('TC25 - Quick Config → Save', async () => {
await FormPage. configureQuickConfigFull()
})

})