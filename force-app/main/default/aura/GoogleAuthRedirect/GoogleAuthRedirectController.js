({
    init: function (component, event, helper) {
        const hash = window.location.hash;
        if (hash) {
            const params = new URLSearchParams(hash.substring(1));
            const accessToken = params.get('access_token');

            if (accessToken) {
                // Store access token in local storage
                localStorage.setItem('google_access_token', accessToken);
                
                // Redirect to the main LWC component
                const redirectUrl = '/your-main-lwc-url'; // Update with your actual LWC URL
                window.location.href = redirectUrl; // Perform the redirect
            } else {
                component.set("v.errorMessage", "Failed to retrieve access token.");
            }
        }
    }
});