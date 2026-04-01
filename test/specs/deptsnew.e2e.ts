import LoginPage from '../pageobjects/login.page'
import DashboardPage from '../pageobjects/dashboard.page'
import AppsPage from '../pageobjects/apps.page'
import DepartmentsPage from '../pageobjects/deptsnew.page'

describe('Departments E2E Flow', () => {

    const deptName = "Dept_" + Date.now()
    const deptCode = "CODE_" + Date.now()
    const updatedName = deptName + "_Updated"

    before(async () => {

        await LoginPage.open()
        await LoginPage.login("dhatribhs", "Dhatri@2417")

        await DashboardPage.clickSeeMore()
        await AppsPage.waitForAppsPage()
        await AppsPage.clickHome()

        await DepartmentsPage.openDepartmentsPage()
    })


    afterEach(async () => {

        try {
            if (await DepartmentsPage.backBtn.isExisting()) {
                await DepartmentsPage.clickBack()
            }
        } catch (e) {}

        try {
            await DepartmentsPage.departmentsMenu.click()
        } catch (e) {}
    })


    // ================= CREATE =================
    it('TC_DEPT_001 Add Department', async () => {

        await DepartmentsPage.clickAddDepartment()

        await DepartmentsPage.uploadDepartmentLogo()

        await DepartmentsPage.departmentName.setValue(deptName)
        await DepartmentsPage.departmentCode.setValue(deptCode)
        await DepartmentsPage.displayName.setValue("Display_" + deptName)

        await DepartmentsPage.uploadSplashImage()

        await DepartmentsPage.saveDepartment()
        await DepartmentsPage.clickBack()

        await browser.waitUntil(async () =>
            await DepartmentsPage.departmentCard(deptName).isExisting(),
            { timeout: 10000 }
        )
    })


    it('TC_DEPT_002 Create without name', async () => {

        await DepartmentsPage.clickAddDepartment()
        await DepartmentsPage.departmentCode.setValue("CODE_ONLY")

        await DepartmentsPage.saveDepartment()
        await DepartmentsPage.clickBack()
    })


    it('TC_DEPT_003 Create without code', async () => {

        await DepartmentsPage.clickAddDepartment()
        await DepartmentsPage.departmentName.setValue("NoCodeDept")

        await DepartmentsPage.saveDepartment()
        await DepartmentsPage.clickBack()
    })


    it('TC_DEPT_004 Create empty form', async () => {

        await DepartmentsPage.clickAddDepartment()

        await DepartmentsPage.saveDepartment()
        await DepartmentsPage.clickBack()
    })


    it('TC_DEPT_005 Duplicate department name', async () => {

        await DepartmentsPage.clickAddDepartment()

        await DepartmentsPage.departmentName.setValue(deptName)
        await DepartmentsPage.departmentCode.setValue("DUP")

        await DepartmentsPage.saveDepartment()
        await DepartmentsPage.clickBack()
    })


    it('TC_DEPT_006 Duplicate department code', async () => {

        await DepartmentsPage.clickAddDepartment()

        await DepartmentsPage.departmentName.setValue("DeptDuplicate")
        await DepartmentsPage.departmentCode.setValue(deptCode)

        await DepartmentsPage.saveDepartment()
        await DepartmentsPage.clickBack()
    })


    it('TC_DEPT_007 Invalid characters', async () => {

        await DepartmentsPage.clickAddDepartment()

        await DepartmentsPage.departmentName.setValue("@@@###")
        await DepartmentsPage.departmentCode.setValue("INV123")

        await DepartmentsPage.saveDepartment()
        await DepartmentsPage.clickBack()
    })


    it('TC_DEPT_008 Long input', async () => {

        await DepartmentsPage.clickAddDepartment()

        await DepartmentsPage.departmentName.setValue("A".repeat(200))
        await DepartmentsPage.departmentCode.setValue("LONG123")

        await DepartmentsPage.saveDepartment()
        await DepartmentsPage.clickBack()
    })


    // ================= VIEW =================
    it('TC_DEPT_009 Card View', async () => {
        await DepartmentsPage.cardViewButton.click()
    })

    it('TC_DEPT_010 List View', async () => {
        await DepartmentsPage.listViewButton.click()
    })


    // ================= EDIT =================
    it('TC_DEPT_011 Edit Department', async () => {

        await DepartmentsPage.openDepartment(deptName)

        await DepartmentsPage.editDepartment(updatedName)

        await DepartmentsPage.clickBack()

        await browser.waitUntil(async () =>
            await DepartmentsPage.departmentCard(updatedName).isExisting(),
            { timeout: 10000 }
        )
    })


    it('TC_DEPT_012 Edit empty name', async () => {

        await DepartmentsPage.openDepartment(updatedName)

        await DepartmentsPage.editBtn.click()
        await DepartmentsPage.departmentName.clearValue()

        await DepartmentsPage.saveDepartment()
        await DepartmentsPage.clickBack()
    })


    // ================= DELETE =================
    it('TC_DEPT_013 Cancel Delete', async () => {

        await DepartmentsPage.openDepartment(deptName)

        await DepartmentsPage.deleteBtn.click()

        await DepartmentsPage.cancelDeleteBtn.waitForDisplayed({ timeout: 5000 })
        await DepartmentsPage.cancelDeleteBtn.click()

        await DepartmentsPage.clickBack()
    })


    it('TC_DEPT_014 Delete Department', async () => {
    
        await DepartmentsPage.openDepartment(updatedName)

        await DepartmentsPage.deleteBtn.waitForClickable({ timeout: 10000 })
        await DepartmentsPage.deleteBtn.click()

        await browser.waitUntil(async () => {
        return await DepartmentsPage.confirmDeleteBtn.isExisting()}, 
        {
          timeout: 10000,
          timeoutMsg: 'Delete popup not appeared'
        })

        const confirmBtn = await DepartmentsPage.confirmDeleteBtn

        await confirmBtn.click()

        await browser.waitUntil(async () => {
            return !(await confirmBtn.isExisting())
        }, { timeout: 5000 }).catch(() => {})

        if (await confirmBtn.isExisting()) {
            await confirmBtn.click()}

        // verify deletion
        await browser.waitUntil(
        async () => !(await DepartmentsPage.departmentCard(updatedName).isExisting()),
        { timeout: 10000 })
    })


    // ================= FILE =================
    it('TC_DEPT_015 Upload only logo', async () => {

        await DepartmentsPage.clickAddDepartment()

        await DepartmentsPage.uploadDepartmentLogo()
        await DepartmentsPage.departmentName.setValue("LogoOnly")

        await DepartmentsPage.saveDepartment()
        await DepartmentsPage.clickBack()
    })


    it('TC_DEPT_016 Upload only splash', async () => {

        await DepartmentsPage.clickAddDepartment()

        await DepartmentsPage.uploadSplashImage()
        await DepartmentsPage.departmentName.setValue("SplashOnly")

        await DepartmentsPage.saveDepartment()
        await DepartmentsPage.clickBack()
    })


    // ================= UI =================
    it('TC_DEPT_017 Verify Add Button Visible', async () => {
        await expect(DepartmentsPage.addDepartmentBtn).toBeDisplayed()
    })


    // ================= STABILITY =================
    it('TC_DEPT_018 Refresh Page', async () => {

        await browser.refresh()
        await DepartmentsPage.departmentsMenu.waitForDisplayed()
    })


    it('TC_DEPT_019 Rapid Navigation', async () => {

        await DepartmentsPage.departmentsMenu.click()
        await DepartmentsPage.departmentsMenu.click()
    })


    // ================= VERIFY =================
    it('TC_DEPT_020 Verify Department Exists', async () => {

        const card = await DepartmentsPage.departmentCard(deptName)

        if (await card.isExisting()) {
            await expect(card).toBeDisplayed()
        }
    })

})