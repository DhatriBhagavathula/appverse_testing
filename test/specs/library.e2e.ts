import LibraryPage from '../pageobjects/library.page'
import LoginPage from '../pageobjects/login.page'
import DashboardPage from '../pageobjects/dashboard.page'
import AppsPage from '../pageobjects/appverse.page'

describe('Appverse Home Module - Complete Automation', () => {

    let queryName: string

    before(async () => {

        await LoginPage.open()

        await LoginPage.login(
            'dhatri',
            'Dhatri@24'
        )

        await DashboardPage.clickSeeMore()

        await AppsPage.waitForAppsPage()

        await AppsPage.clickHome()

        await AppsPage.validateHomePage()
    })

    it('TC_LIBRARY_001 Create Custom Query', async () => {

        queryName = 'Sample' + Date.now()

        await LibraryPage.createCustomQuery(queryName)

        await expect(
            $(`//*[contains(text(),"${queryName}")]`)
        ).toBeDisplayed()
    })

    it('TC_LIBRARY_002 Edit Query Status And Delete Query', async () => {

        await LibraryPage.openCustomQueries()

        await LibraryPage.openQuery(queryName)

        await LibraryPage.editQueryToActive()
      
        await LibraryPage.deleteQuery()
    })
})