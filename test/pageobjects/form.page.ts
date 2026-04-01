class FormPage {

    // ===== ELEMENTS =====
    get createFormBtn() {
        return $('(//div[normalize-space()="Create Form"])[last()]')
    }

    get titleInput() {
        return $('//input[@placeholder="Enter title"]')
    }

    get xlsBtn() {
        return $('(//div[contains(@class,"btn-container")]//button)[1]')
    }

    get formBuilderBtn() {
        return $('(//div[contains(@class,"btn-container")]//button)[2]')
    }

    get createBtn() {
        return $('//button[contains(@class,"done")]')
    }

    get cancelBtn() {
        return $('//button[contains(@class,"cancel")]')
    }

    get xlsUploadInput() {
        return $('#fileDropRef')
    }

    formCard(title: string) {
        return $(`//div[contains(@class,"project-card")]//div[contains(text(),"${title}")]`)
    }

    // ===== OPEN POPUP =====
    async openCreateFormPopup() {
        await this.createFormBtn.waitForDisplayed({ timeout: 60000 })
        await this.createFormBtn.scrollIntoView()
        await browser.execute(el => el.click(), await this.createFormBtn)
        await this.titleInput.waitForDisplayed({ timeout: 30000 })
    }

    // ===== BACK TO FORMS =====
    async goBackToFormsPage() {
        await browser.pause(2000)
        await browser.back()
        await this.createFormBtn.waitForDisplayed({ timeout: 60000 })
    }

    // ===== CANCEL XLS =====
    async cancelXlsForm(title: string) {
        await this.openCreateFormPopup()
        await this.titleInput.setValue(title)
        await browser.execute(el => el.click(), await this.xlsBtn)
        await browser.execute(el => el.click(), await this.cancelBtn)
        await this.createFormBtn.waitForDisplayed({ timeout: 60000 })
    }

    // ===== BUILDER FORM =====
    async createBuilderForm(title: string) {
        await this.openCreateFormPopup()
        await this.titleInput.setValue(title)
        await browser.execute(el => el.click(), await this.formBuilderBtn)
        await browser.execute(el => el.click(), await this.createBtn)
        await browser.pause(2000)
        await this.goBackToFormsPage()
        await this.formCard(title).waitForDisplayed({ timeout: 60000 })
    }

    // ===== XLS FORM =====
    async createXlsForm(title: string, filePath: string) {
        await this.openCreateFormPopup()
        await this.titleInput.setValue(title)
        await browser.execute(el => el.click(), await this.xlsBtn)

        await this.xlsUploadInput.waitForExist({ timeout: 30000 })
        const file = await browser.uploadFile(filePath)
        await this.xlsUploadInput.setValue(file)

        await browser.pause(1500)
        await browser.execute(el => el.click(), await this.createBtn)

        await browser.pause(2000)
        await this.goBackToFormsPage()

        await this.formCard(title).waitForDisplayed({ timeout: 60000 })
    }

    // ===== NAVIGATION TABS =====
    get mySpaceTab() {
        return $('//button[normalize-space()="My Space"]')
    }

    get userAllocationTab() {
        return $('//button[normalize-space()="User Allocation"]')
    }

    async goToUserAllocation() {
        await this.userAllocationTab.waitForDisplayed({ timeout: 60000 })
        await this.userAllocationTab.click()
    }

    async goToMySpace() {
        await this.mySpaceTab.waitForDisplayed({ timeout: 60000 })
        await this.mySpaceTab.click()
    }

    // ===== CARD ACTION ICONS =====
    formAllocationIcon(title: string) {
        return $(`//div[contains(@class,"project-card")]//div[contains(text(),"${title}")]
            /ancestor::div[contains(@class,"project-card")]
            //i[contains(@class,"vz-icon-allocation")]`)
    }

    formBuilderIcon(title: string) {
        return $(`//div[contains(@class,"project-card")]//div[contains(text(),"${title}")]
            /ancestor::div[contains(@class,"project-card")]
            //i[contains(@class,"vz-icon-form-builder")]`)
    }

    get allocateBtn() {
        return $('//button[.//span[normalize-space()="Allocate"]]')
    }

    get fieldsSection() {
        return $('//h3[normalize-space()="Fields"]')
    }

    // ===== ALLOCATION =====
    async openFormAllocation(title: string) {
        const icon = await this.formAllocationIcon(title)
        await icon.waitForDisplayed({ timeout: 60000 })
        await icon.click()
        await this.allocateBtn.waitForDisplayed({ timeout: 60000 })
    }

    async goBackFromAllocation() {
        await browser.back()
        await this.createFormBtn.waitForDisplayed({ timeout: 60000 })
    }

}

export default new FormPage()