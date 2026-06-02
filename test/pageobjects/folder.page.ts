class FolderPage {

    // ===== CARD IN GRID =====
    cardTitle(name: string) {
        return $(`//div[contains(@class,"card")]//*[text()="${name}"]`)
    }
    
    cardInGrid(name: string) {
        return $(`//div[contains(@class,"card") and contains(.,"${name}")]`)
    }

    // ===== CREATE FOLDER DIV TOOLBAR =====
    get createFolderBtn() {
        return $('(//div[normalize-space()="Create Folder"])[last()]')
    }

    get folderNameInput() {
        return $('//input[@placeholder="Enter name"]')
    }

    get folderDescInput() {
        return $('//textarea[@placeholder="Enter description"]')
    }

    get createBtn() {
        return $('//button[normalize-space()="Create"]')
    }

    get cancelBtn() {
        return $('//button[normalize-space()="Cancel"]')
    }

    get deleteOption() {
        return $("//span[text()='Delete']")
    }

    get confirmDeleteBtn() {
        return $("//button[contains(@class,'p-confirm-dialog-accept')]")
    }

    // ===== VERIFY =====
    folderTitle(name: string) {
        return $(`//div[contains(@class,"card")]//*[text()="${name}"]`)
    }

    async waitForCardInGrid(cardName: string) {

        const card = this.cardTitle(cardName)

        await browser.waitUntil(
            async () => await card.isDisplayed(),
            {
                timeout: 1000,
                timeoutMsg: "Card not visible in Apps grid"
            }
        )

        await browser.pause(1000)
    }

    // ===== OPEN CARD =====
    async openCard(cardName: string) {

        const card = this.cardTitle(cardName)

        await card.scrollIntoView()
        await browser.pause(1000)
        await browser.execute(el => el.click(), await card)

        await browser.waitUntil(
            async () => (await browser.getUrl()).includes('app-detail'),
            { timeout: 1000 }
        )

        await browser.pause(1000)
    }

    // ===== OPEN POPUP =====
    async openCreateFolderPopup() {

        const btn = this.createFolderBtn

        await btn.waitForDisplayed({ timeout: 1000 })
        await btn.scrollIntoView()
        await browser.pause(1000)

        await browser.execute(el => el.click(), await btn)

        await this.folderNameInput.waitForDisplayed({ timeout: 1000 })
    }

    // ===== CREATE =====
    async createFolder(name: string, desc: string) {

        await this.openCreateFolderPopup()

        await this.folderNameInput.setValue(name)
        await this.folderDescInput.setValue(desc)

        await this.createBtn.waitForClickable({ timeout: 1000 })
        await this.createBtn.click()

        await browser.pause(1000)
    }

}

export default new FolderPage()