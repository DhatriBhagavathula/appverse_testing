class LibraryPage {

    get libraryMenu() {
        return $('//button[contains(.,"Library")]')
    }

    get customQueriesCard() {
        return $('//vz-card[.//text()[contains(.,"Custom Queries")]]')
    }

    get addQueryBtn() {
        return $('//button[contains(.,"Add query")]')
    }

    get queryNameInput() {
        return $('input[formcontrolname="name"]')
    }

    get initialFormDropdown() {
        return $('p-dropdown[formcontrolname="formId"]')
    }

    get customOption() {
        return $('//li[@aria-label="custom"]')
    }

    get mongoEditor() {
        return $('.monaco-editor')
    }

    get saveBtn() {
        return $('//button[contains(.,"Save")]')
    }

    get editBtn() {
        return $('button.custom-button')
    }

    get deleteBtn() {
        return $('button.custom-delete-button')
    }

    get statusDropdown() {
        return $('p-dropdown[formcontrolname="statusOption"]')
    }

    get activeOption() {
        return $('//li[@aria-label="Active"]')
    }

    get confirmDeleteBtn() {
        return $('//button[contains(@class,"p-confirm-dialog-accept")]')
    }

    get showPreviewBtn() {
        return $('//button[contains(.,"Show Preview")]')
    }

    get previewResult() {
        return $('//div[contains(@class,"sub-container")]//pre')
    }

    get addSchemaBtn() {
        return $('//button[contains(.,"Add Schema")]')
    }

    get fieldNameInput() {
        return $('//p[contains(text(),"Field Name")]/following::input[1]')
    }

    get displayNameInput() {
        return $('//p[contains(text(),"Display Name")]/following::input[1]')
    }

    get dataTypeDropdown() {
        return $('p-dropdown[formcontrolname="type"]')
    }

    get stringOption() {
        return $('//li[@aria-label="String"]')
    }

    get selectOneIcon() {return $('//i[contains(@class,"icon-single-select")]')}
    get listOfValuesAccordion() {return $('//span[normalize-space()="List of Values"]/ancestor::a')}
    get dataSourceDropdown() {return $('//span[contains(@class,"p-dropdown-label")]')}
    get CQOption() {return $('//li[@role="option"]//span[normalize-space()="Custom Query"]')}
    get nameInput() { return $('//input[@placeholder="Enter unique name for the question"]') }
    get fieldLabelInput() { return $('//input[@placeholder="Enter display label"]') }
    get selectQueryDropdown() {return $('p-dropdown[formcontrolname="customQueryId"]')}
    get selectNameKeyDropdown() {return $('p-dropdown[formcontrolname="nameKey"]')}
    get selectLabelKeyDropdown() {return $('p-dropdown[formcontrolname="labelKey"]')}
    get saveFieldBtn() {return $('//button[contains(.,"Save")]')}
    get appsMenu() {return $('//button[contains(.,"Apps")]')}

    get appsSearch() {
        return $('input[placeholder="Search"]')}

    get customFormCard() {
        return $('//vz-card[.//*[contains(text(),"custom")]]')
    }
    
    get formBuilderTab() {
        return $('body > app-root > div > div > div.router-wrap > app-home > app-projects-layout > div > div.px-2.mr-3.bg-white.border-round-xl.border-1.border-200.overflow-x-auto.overflow-y-hidden.flex.justify-content-between.footer-nav-bar.gap-1.ng-star-inserted > div:nth-child(2) > div:nth-child(2)')
    }

    async openCustomQueries() {

        await this.libraryMenu.waitForClickable()
        await this.libraryMenu.click()

        await this.customQueriesCard.waitForClickable()
        await this.customQueriesCard.click()
    }

    async selectInitialFormCustom() {

        await this.initialFormDropdown.waitForClickable()
        await this.initialFormDropdown.click()

        await this.customOption.waitForClickable()
        await this.customOption.click()
    }

    async enterMongoQuery() {

        const editor = await this.mongoEditor

        await editor.waitForDisplayed()

        await editor.click()

        await browser.keys(['Control', 'a'])

        await browser.keys('Backspace')

        await browser.keys(`
[            
{
"$match":{
"source.Salary":{
"$lt":1000
}
}
},
{
"$project":{
"_id":1,
"name":"$source.name",
"Salary":"$source.Salary"
}
}
]
`)
    }

    async createCustomQuery(queryName: string) {

        await this.openCustomQueries()

        await this.addQueryBtn.waitForClickable()
        await this.addQueryBtn.click()

        await this.queryNameInput.waitForDisplayed()
        await this.queryNameInput.setValue(queryName)

        await this.selectInitialFormCustom()

        await browser.pause(1000)

        await this.enterMongoQuery()

        await browser.pause(1000)

        await this.saveBtn.scrollIntoView()

        await browser.execute(
            el => el.click(),
            await this.saveBtn
        )
    }

    async openQuery(queryName: string) {

        const card = await $(`//*[contains(text(),"${queryName}")]`)

        await card.waitForDisplayed({
            timeout: 20000
        })

        await card.scrollIntoView()

        await card.click()
    }

    async editQueryToActive() {

        await this.editBtn.waitForExist({
            timeout: 15000
        })

        await this.editBtn.scrollIntoView()

        await browser.execute(
            el => el.click(),
            await this.editBtn
        )

        await this.statusDropdown.waitForClickable({
            timeout: 10000
        })

        await this.statusDropdown.click()

        await this.activeOption.waitForClickable({
            timeout: 10000
        })

        await this.activeOption.click()
        await this.verifySalaryLessThan1000Preview()
        await this.addSchema(
        'salary',
        'Integer',
        'Salary'
    )

        await this.saveBtn.waitForExist({
            timeout: 10000
        })

        await browser.execute(
            el => el.click(),
            await this.saveBtn
        )
    }

    async deleteQuery() {
        
        await this.deleteBtn.waitForExist({
            timeout: 10000})

        await browser.execute(
            el => el.click(),
            await this.deleteBtn)

        await this.confirmDeleteBtn.waitForDisplayed({
            timeout: 10000})

        await browser.pause(1000)

        await browser.execute(
            el => el.click(),
            await this.confirmDeleteBtn)
    }

    async verifySalaryLessThan1000Preview() {
        
        await this.showPreviewBtn.click()

        await browser.pause(3000)

        const previewText = await this.previewResult.getText()

        const numbers =
        previewText.match(/"Salary"\s*:\s*(\d+)/g) || []
        expect(numbers.length).toBeGreaterThan(0)

        for (const item of numbers) {
            const salary = Number(
                item.match(/\d+/)?.[0])

        expect(salary).toBeLessThan(1000)}
    }

    async addSchema(fieldName: string, dataType: string, displayName: string) {
            
        await this.addSchemaBtn.click()

        await this.fieldNameInput.setValue(fieldName)

        await this.dataTypeDropdown.click()

        await $(`//li[@aria-label="${dataType}"]`).click()

        await this.displayNameInput.setValue(displayName)

        await browser.execute(el => el.click(), await this.saveBtn)
    }
    
}

export default new LibraryPage()