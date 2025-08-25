import { LightningElement, track } from 'lwc';

export default class MainComponent extends LightningElement {
    @track accessToken;
    @track errorMessage;

    connectedCallback() {
        this.accessToken = localStorage.getItem('google_access_token');
        if (!this.accessToken) {
            this.errorMessage = 'Access token not found. Please authorize.';
        }
    }

    authorizeGoogle() {
        const clientId = '403203421870-k9std4or8v6fasma66bvcukbh64vruj7.apps.googleusercontent.com';
        const redirectUri = 'https://aliyajahemad-b-dev-ed--c.develop.vf.force.com/apex/GoogleAuthRedirect'; // Update to point to the Visualforce page
        const scope = 'https://www.googleapis.com/auth/drive';
        
        const oauthUrl = `https://accounts.google.com/o/oauth2/auth?response_type=token&client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}`;
        window.open(oauthUrl, '_blank');
    }
}