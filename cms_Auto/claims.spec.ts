
import { test } from '../src/config/fixtures'
import { ClaimsPage } from '../src/pages/claims'



test.describe('Claims Page Tests',() => {

   let claimsPage: ClaimsPage   

   test.beforeEach(async ({ pageWithLogin }) => {
        claimsPage = new ClaimsPage(pageWithLogin)

   })

   test ('TC-09 verify claims page visibility', async() =>{
        await claimsPage.verifyClaimspage()
   })

   test ('TC-10 Enter new detais in claims and verify the same', async() => {
        await claimsPage.verifyclickNewclaims()
   })
   
   test ('TC-11 validate empty claim fields', async() =>{
         await claimsPage.validateEmptyclaimfields()

   })

   test ('TC-12 valiate policy and prgram', async() => {
        await claimsPage.selectprogramAndpolicy()
   })
   

})
