import { $ } from '@wdio/globals'

class DepartmentsPage {

    // ================= MENU =================
    get departmentsMenu() {
        return $('//button[contains(.,"Departments")]')
    }

    get addDepartmentBtn() {
        return $('button=Add Department')
    }


    // ================= INPUTS =================
    get departmentName() {
        return $('input[placeholder="Enter department name"]')
    }

    get displayName() {
        return $('input[placeholder="Leave blank if same as name"]')
    }

    get departmentCode() {
        return $('input[name="code"]')
    }


    // ================= ACTION BUTTONS =================
    get saveBtn() {
        return $('//div[contains(text(),"Save")]')
    }

    get editBtn() {
        return $('//div[contains(text(),"Edit")]')
    }

    get deleteBtn() {
        return $('//div[contains(text(),"Delete")]')
    }

    get confirmDeleteBtn() {
        return $('.p-confirm-dialog-accept')   // YES
    }

    get cancelDeleteBtn() {
        return $('.p-confirm-dialog-reject')   // CANCEL
    }

    get backBtn() {
        return $('.back-button button')
    }


    // ================= VIEW =================
    get cardViewButton() {
        return $('i.pi-th-large')
    }

    get listViewButton() {
        return $('i.pi-bars')
    }


    // ================= DYNAMIC =================
    departmentCard(name: string) {
        return $(`//*[contains(text(),"${name}")]`)
    }


    // ================= FILE UPLOAD =================
    get logoUploadInput() {
        return $('#fileDropRef')
    }

    get splashUploadInput() {
        return $('#splashFileDropRef')
    }


    // ================= NAVIGATION =================
    async openDepartmentsPage() {
        await this.departmentsMenu.waitForDisplayed({ timeout: 10000 })
        await this.departmentsMenu.click()
    }

    async ensureDepartmentsPage() {
        const isVisible = await this.addDepartmentBtn.isExisting()

        if (!isVisible) {
            await this.departmentsMenu.click()
            await this.addDepartmentBtn.waitForDisplayed({ timeout: 10000 })
        }
    }


    // ================= BASIC ACTIONS =================
    async clickAddDepartment() {
        await this.addDepartmentBtn.waitForDisplayed({ timeout: 10000 })
        await this.addDepartmentBtn.click()
    }

    async saveDepartment() {
        await this.saveBtn.waitForClickable({ timeout: 10000 })
        await this.saveBtn.click()
    }


    async clickBack() {

        await this.backBtn.waitForDisplayed({ timeout: 10000 })
        await this.backBtn.click()

        // handle unsaved popup if appears
        try {
            await this.confirmDeleteBtn.waitForDisplayed({ timeout: 3000 })
            await this.confirmDeleteBtn.click()
        } catch (e) {}
    }


    async openDepartment(name: string) {

        const card = await this.departmentCard(name)

        await card.waitForDisplayed({ timeout: 15000 })
        await card.scrollIntoView()

        await browser.pause(500)

        await card.click()
    }


    // ================= EDIT =================
    async editDepartment(newName: string) {

        await this.editBtn.waitForClickable({ timeout: 10000 })
        await this.editBtn.click()

        await this.departmentName.waitForDisplayed({ timeout: 10000 })

        await this.departmentName.clearValue()
        await this.departmentName.setValue(newName)

        await this.saveDepartment()
    }


    // ================= DELETE =================
    async deleteDepartment() {

        await this.deleteBtn.waitForClickable({ timeout: 10000 })
        await this.deleteBtn.click()

        // wait for popup 
        await browser.waitUntil(async () => {
            return await this.confirmDeleteBtn.isExisting()
        }, {
            timeout: 10000,
            timeoutMsg: 'Delete popup not appeared'
        })

        await this.confirmDeleteBtn.click()

        if (await this.confirmDeleteBtn.isExisting()) {
            await this.confirmDeleteBtn.click()
        }
    }


    async cancelDelete() {

        await this.deleteBtn.waitForClickable({ timeout: 10000 })
        await this.deleteBtn.click()

        await this.cancelDeleteBtn.waitForDisplayed({ timeout: 10000 })
        await this.cancelDeleteBtn.click()
    }


    // ================= FILE UPLOAD =================
    async uploadDepartmentLogo() {

        const filePath = await browser.uploadFile('./test/data/app.png')

        await this.logoUploadInput.waitForExist({ timeout: 15000 })

        await browser.execute(
            (el) => el.classList.remove('hidden'),
            await this.logoUploadInput
        )

        await this.logoUploadInput.setValue(filePath)

        await browser.pause(2000)
    }


    async uploadSplashImage() {

        const filePath = await browser.uploadFile('./test/data/bg.jpg')

        await this.splashUploadInput.waitForExist({ timeout: 15000 })

        await browser.execute(
            (el) => el.classList.remove('hidden'),
            await this.splashUploadInput
        )

        await this.splashUploadInput.setValue(filePath)

        await browser.pause(3000)
    }

}

export default new DepartmentsPage()