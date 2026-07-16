import { test } from '../src/config/fixtures'
import { UsersPage } from '../src/pages/user'

test.describe('Users Page Tests', () => {

    let userPage: UsersPage

    test.beforeEach(async ({ pageWithLogin}) => {
        userPage = new UsersPage(pageWithLogin)
    })

    test(' @regression TC-005 Verify validation when required fields are empty', async () => {
        await userPage.navigateViaDashboard('Administrator', 'Users')
        await userPage.verifyUserPage()
    })

    test('TC-006 verify user creation details', async () => {
        await userPage.navigateViaDashboard('Administrator', 'Users')
        await userPage.verifyUserCreationdetails()

    })

    test('TC-007 verify the user credentails page shoul not be', async () => {
        await userPage.navigateViaDashboard('Administrator', 'Users')
        await userPage.verifyValidationFieldsareempty()

    })

    test('TC-008 verify name header filter', async ()  => {
        await userPage.navigateViaDashboard('Administrator', 'Users')
        await userPage.verifyNameHeaderfilter()

    })
    
    test ('TC-022 verify Validation messages', async() => {
        await userPage.navigateViaDashboard('Administrator', 'Users')
        await userPage.verifyValidationmessagesdisplayed()
    })

    
    test ('TC-23 verify user Deactivation is successfull', async() => {
        await userPage.navigateViaDashboard('Administrator', 'Users')
        await userPage.verifyDeactivation()
    })

    test('TC-24 validate the password and confirm password matches', async() => {
        await userPage.navigateViaDashboard('Administrator', 'Users')
        await userPage.validatePassword()
    })
    
    test('TC-25 verify newly added firm is selected and saved', async () => {
        await userPage.navigateViaDashboard('Administrator', 'Users')
        await userPage.verifyNewlyaddedfirm()
    })

     test('TC-26 verify add firm popup closed And entered data isnot saved',async() =>{
        await userPage.navigateViaDashboard('Administrator', 'Users')
        await userPage.addfirmpopupclosedAndentereddataisnotsaved()
     })
})
