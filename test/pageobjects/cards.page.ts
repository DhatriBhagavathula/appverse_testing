class CreateCardPage {

    // + button
    get createCardBtn() {
        return $('//button[.//span[contains(@class,"pi-plus")]]')
    }

    // fields
    get cardNameInput() {
        return $('//input[@placeholder="Enter name"]')
    }

    get cardDescInput() {
        return $('//textarea[@placeholder="Enter description"]')
    }

    // uploads
    get iconUploadInput() {
        return $('#fileDropRef')
    }

    get backgroundUploadInput() {
        return $('#backdropFileDropRef')
    }

    // buttons
    get createBtn() {
        return $('//button[normalize-space()="Create"]')
    }

    get cancelBtn() {
        return $('//button[normalize-space()="Cancel"]')
    }

    // verification
    cardTitle(name: string) {
        return $(`//div[contains(@class,"card")]//*[normalize-space()="${name}"]`)
    }

    async openPopup() {
        await this.createCardBtn.waitForClickable({ timeout: 20000 })
        await this.createCardBtn.click()

        // wait for popup animation + input ready
        await browser.waitUntil(async () => {
            return await this.cardNameInput.isDisplayed() &&
                   await this.cardNameInput.isEnabled()
        }, {
            timeout: 20000,
            timeoutMsg: 'Popup input not ready'
        })

        // ensure interactable
        await this.cardNameInput.click()
    }

    async createCard(name: string, desc: string, icon: string, bg: string) {
        await this.openPopup()

        await this.cardNameInput.setValue(name)
        await this.cardDescInput.setValue(desc)

        const iconRemote = await browser.uploadFile(icon)
        await this.iconUploadInput.setValue(iconRemote)

        const bgRemote = await browser.uploadFile(bg)
        await this.backgroundUploadInput.setValue(bgRemote)

        await this.createBtn.click()
        await this.cardTitle(name).waitForDisplayed({ timeout: 20000 })
    }

    // ===== CARD IN GRID =====
    cardInGrid(name: string) {
        return $(`//div[contains(@class,"card") and contains(.,"${name}")]`)
    }

    get editSidebar() {
        return $('//div[contains(@class,"p-sidebar-content")]')
    }

    async openEditFromCard(name: string) {
        const card = await this.cardInGrid(name)

        await card.waitForDisplayed({ timeout: 20000 })
        await card.scrollIntoView()
        await browser.pause(500)

        // CLICK 3 DOTS
        const menuBtn = await card.$('.//button[contains(@class,"menu-btn")]')

        await menuBtn.waitForDisplayed({ timeout: 20000 })
        await menuBtn.click()

        // WAIT FOR MENU
        const overlayMenu = $('//ul[contains(@class,"menu-list")]')
        await overlayMenu.waitForDisplayed({ timeout: 20000 })

        // CLICK EDIT
        const editOption = $('//ul[contains(@class,"menu-list")]//li[contains(.,"Edit")]')

        await editOption.waitForDisplayed({ timeout: 20000 })
        await editOption.click()

        // WAIT FOR SIDEBAR
        await this.editSidebar.waitForDisplayed({ timeout: 20000 })
    }

    async saveEdit() {
        const saveBtn = $('//button[.//text()[normalize-space()="Save"]]')

        await saveBtn.waitForDisplayed({ timeout: 20000 })
        await saveBtn.scrollIntoView()

        await saveBtn.click()

        await browser.waitUntil(
            async () => !(await this.editSidebar.isDisplayed().catch(() => false)),
            { timeout: 20000 }
        )
    }

    async exportCard(name: string) {
        const card = await this.cardInGrid(name)

        await card.scrollIntoView()

        const menuBtn = await card.$('.//button[contains(@class,"menu-btn")]')

        await menuBtn.waitForDisplayed({ timeout: 20000 })
        await menuBtn.click()

        // CLICK EXPORT
        const exportOption = await $('//li[.//text()[normalize-space()="Export"] and not(contains(@style,"display: none"))]')

        await exportOption.waitForDisplayed({ timeout: 20000 })
        await exportOption.click()

        await browser.pause(2000)
    }
}

export default new CreateCardPage()