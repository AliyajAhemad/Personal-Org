@isTest
public class ContactTriggerTest {

    @isTest
    static void testContactOtherPhoneAssignment() {
        // Create test data: Account and Contact records
        Account testAccount = new Account(Name = 'Test Account', Phone = '123-456-7890');
        insert testAccount;
        
        Contact testContact1 = new Contact(FirstName = 'Deval', LastName = 'Doe', AccountId = testAccount.Id);
		Contact testContact2 = new Contact(FirstName = 'Nathan', LastName = 'Doe', AccountId = testAccount.Id);
        
        // Insert the test data
        List<Contact> contactsToInsert = new List<Contact>{testContact1, testContact2};
        insert contactsToInsert;

        // Query the inserted contacts
        List<Contact> insertedContacts = [SELECT Id, OtherPhone, AccountId FROM Contact WHERE Id IN :contactsToInsert];

        // Ensure the trigger handler updated the contact's OtherPhone field
        for (Contact con : insertedContacts){
            if (con.AccountId != null) {
                // Check if OtherPhone is populated with the Account's Phone value
                System.assertEquals(testAccount.Phone, con.OtherPhone, 'OtherPhone should be populated with the Account\'s Phone');
            }
        }
    }
}