
class CreateCardPage {

    // ================= BUTTONS =================

    get createCardBtn() {
        return $('//button[.//span[contains(@class,"pi-plus")]]')
    }

    get createBtn() {
        return $('//button[normalize-space()="Create"]')
    }

    get cancelBtn() {
        return $('//button[normalize-space()="Cancel"]')
    }

    get importAppBtn() {
        return $('button=Import App')
    }

    get createAppBtn() {
        return $('button=Create App')
    }

    get cloneBtn() {
        return $('//button[contains(@class,"done")]')
    }

    get logoutBtn() {
        return $('//li[@aria-label="Log out"]')
    }

    get confirmDeleteBtn() {
        return $('//button[contains(@class,"p-confirm-dialog-accept")]')
    }


    // ================= INPUTS =================

    get cardNameInput() {
        return $('//input[@placeholder="Enter name"]')
    }

    get cardDescInput() {
        return $('//textarea[@placeholder="Enter description"]')
    }

    get searchInput() {
        return $('input[placeholder="Search"]')
    }


    // ================= FILE UPLOADS =================

    get iconUploadInput() {
        return $('#fileDropRef')
    }

    get backgroundUploadInput() {
        return $('#backdropFileDropRef')
    }


    // ================= APP ELEMENTS =================

    get customApp() {
        return $('//div[contains(text(),"Custom")]')
    }

    get threeDotsBtn() {
        return $('(//button[contains(@class,"menu-btn")])[1]')
    }


    // ================= MENU OPTIONS =================

    get publishOption() {
        return $('//*[normalize-space()="Publish"]')
    }

    get republishOption() {
        return $('//*[contains(normalize-space(),"Re-Publish")]')
    }

    get cloneOption() {
        return $('//*[normalize-space()="Clone"]')
    }

    get deleteOption() {
        return $('//*[normalize-space()="Delete"]')
    }

    get exportOption() {
        return $('//*[normalize-space()="Export"]')
    }

    // ===== PUBLISH FORM FIELDS =====

    get solutionNameInput() {
        return $('#name')
    }

    get solutionShortNameInput() {
        return $('#shortName')
    }

    get publishBtn() {
        return $('//button[contains(.,"Publish")]')
    }


    // ================= VERIFICATIONS =================

    cardTitle(name: string) {
        return $(`//div[contains(@class,"card")]//*[normalize-space()="${name}"]`)
    }

    clonedApp(name: string) {
        return $(`//div[contains(text(),"${name}")]`)
    }

    cardInGrid(name: string) {
        return $(`//div[contains(@class,"card") and contains(.,"${name}")]`)
    }

    get editSidebar() {
        return $('//div[contains(@class,"p-sidebar-content")]')
    }


    // ================= COMMON METHODS =================

    async searchApp(appName: string) {

        await this.searchInput.waitForDisplayed({ timeout: 10000 })

        await this.searchInput.clearValue()

        await this.searchInput.setValue(appName)

        await browser.pause(2000)
    }

    async clearSearch() {
        
        await this.searchInput.waitForDisplayed({ timeout: 10000 })

        await this.searchInput.click()

        await browser.keys(['Control', 'a'])

        await browser.keys('Backspace')

        await this.searchInput.setValue(' ')

        await browser.pause(500)

        await this.searchInput.click()

        await browser.keys(['Control', 'a'])

        await browser.keys('Backspace')

        await browser.waitUntil(
            async () => {
                return (await this.searchInput.getValue()) === ''},
                {timeout: 10000,timeoutMsg: 'Search input not cleared'}
        )

        await browser.pause(2000)
    }


    async openThreeDotsMenu() {

        await this.threeDotsBtn.waitForDisplayed({ timeout: 10000 })

        await this.threeDotsBtn.click()

        await browser.pause(1000)
    }


    // ================= CREATE CARD =================

    async openPopup() {

        await this.createCardBtn.waitForClickable({ timeout: 10000 })

        await this.createCardBtn.click()

        await browser.waitUntil(async () => {
            return await this.cardNameInput.isDisplayed() &&
                   await this.cardNameInput.isEnabled()
        }, {
            timeout: 10000,
            timeoutMsg: 'Popup input not ready'
        })

        await this.cardNameInput.click()
    }

    async createCard(name: string, desc: string) {

        await this.openPopup()

        await this.cardNameInput.setValue(name)

        await this.cardDescInput.setValue(desc)

        await this.createBtn.click()

        await this.cardTitle(name).waitForDisplayed({ timeout: 10000 })
    }


    // ================= EDIT CARD =================

    async openEditFromCard(name: string) {

        const card = await this.cardInGrid(name)

        await card.waitForDisplayed({ timeout: 10000 })

        await card.scrollIntoView()

        await browser.pause(500)

        const menuBtn = await card.$('.//button[contains(@class,"menu-btn")]')

        await menuBtn.waitForDisplayed({ timeout: 10000 })

        await menuBtn.click()

        const editOption = $('//*[normalize-space()="Edit"]')

        await editOption.waitForDisplayed({ timeout: 10000 })

        await editOption.click()

        await this.editSidebar.waitForDisplayed({ timeout: 10000 })
    }

    async saveEdit() {

        const saveBtn = $('//button[.//text()[normalize-space()="Save"]]')

        await saveBtn.waitForDisplayed({ timeout: 10000 })

        await saveBtn.click()

        await browser.pause(2000)
    }


    // ================= EXPORT =================

    async exportCard(name: string) {

        const card = await this.cardInGrid(name)

        await card.scrollIntoView()

        const menuBtn = await card.$('.//button[contains(@class,"menu-btn")]')

        await menuBtn.waitForDisplayed({ timeout: 10000 })

        await menuBtn.click()

        await this.exportOption.waitForDisplayed({ timeout: 10000 })

        await this.exportOption.click()

        await browser.pause(2000)
    }


    // ================= CLONE =================

    async cloneApp() {

        await this.cloneOption.waitForDisplayed({ timeout: 10000 })

        await this.cloneOption.click()

        await this.cloneBtn.waitForClickable({ timeout: 10000 })

        await this.cloneBtn.click()

        await browser.pause(4000)
    }

    

    // ================= DELETE =================

    async deleteCreatedApp(appName: string) {

        await this.searchApp(appName)

        const appCard = await this.clonedApp(appName)

        await appCard.waitForDisplayed({ timeout: 10000 })

        const menuBtn = await $('//button[contains(@class,"menu-btn")]')

        await menuBtn.waitForDisplayed({ timeout: 10000 })

        await menuBtn.click()

        await this.deleteOption.waitForDisplayed({ timeout: 10000 })

        await this.deleteOption.click()

        await this.confirmDeleteBtn.waitForClickable({ timeout: 10000 })

        await this.confirmDeleteBtn.click()

        await browser.pause(4000)

        await this.clearSearch()

        console.log(`${appName} deleted successfully`)
    }
   

    // ================= VERIFY PUBLISH / REPUBLISH =================

    async verifyPublishOrRepublish(appName: string) {
        
        await this.searchApp(appName)

        const appCard = await this.clonedApp(appName)

        await appCard.waitForDisplayed({ timeout: 10000 })

        const menuBtn = await $('//button[contains(@class,"menu-btn")]')

        await menuBtn.waitForClickable({ timeout: 10000 })

        await menuBtn.click()

        await browser.pause(2000)

        const republishExists = await this.republishOption.isExisting()

        const publishExists = await this.publishOption.isExisting()
        
        if (republishExists) {
            console.log('Republish option is visible')
            await expect(this.republishOption).toBeDisplayed()
        } 
        
        else if (publishExists) {
            console.log('Publish option is visible')
            await expect(this.publishOption).toBeDisplayed()
        }

        else {
            throw new Error('Neither Publish nor Republish option found')
        }
        
        await this.clearSearch()
    }



    // ================= CREATE + PUBLISH APP =================

    async createAndPublishApp(appName: string, desc: string) {
        
        await this.createCard(appName, desc)

        await this.searchApp(appName)

        const appCard = await this.clonedApp(appName)

        await appCard.waitForDisplayed({ timeout: 10000 })

        const menuBtn = await $('//button[contains(@class,"menu-btn")]')

        await menuBtn.waitForClickable({ timeout: 10000 })

        await menuBtn.click()

        await this.publishOption.waitForDisplayed({ timeout: 10000 })

        await this.publishOption.click()

        await this.solutionNameInput.waitForDisplayed({ timeout: 10000 })

        const uniqueValue = Date.now()

        await this.solutionNameInput.setValue(
            `${appName}_Solution_${uniqueValue}`)

        await this.solutionShortNameInput.setValue(
            `auto${uniqueValue}`)

        await this.publishBtn.waitForClickable({ timeout: 10000 })
        
        await this.publishBtn.click()

        await browser.pause(3000)

        console.log(`${appName} published successfully`)
    }

}

export default new CreateCardPage()