public class ContactTriggerHandler {
    public static void contactOtherPhoneAssignment(List<Contact> conList) {
        Set<Id> accountIds = new Set<Id>();

        // Collect all the account IDs from the contacts in conList
        for (Contact con : conList) {
            if (con.otherphone == null && con.accountid != null) {
                accountIds.add(con.accountid);
            }
        }

        // Query the associated accounts with their phone numbers
        Map<Id, Account> accountsMap = new Map<Id, Account>([SELECT Id, Phone FROM Account WHERE Id IN :accountIds]);

        // Update the contacts with their associated account's phone numbers
        for (Contact con : conList) {
            if (con.otherphone == null && con.accountid != null) {
                Account acc = accountsMap.get(con.accountid);
                if (acc != null) {
                    con.otherphone = acc.Phone;
                }
            }
        }
    }
}