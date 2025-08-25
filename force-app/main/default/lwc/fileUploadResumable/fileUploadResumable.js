import { LightningElement, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import CLIENT_ID from '@salesforce/label/c.ClientId';
import CLIENT_SECRET from '@salesforce/label/c.Client_Srecret';
import GOOGLE_DRIVE_REFRESH_TOKEN from '@salesforce/label/c.GoogleDriveRefreshToken';
import DRIVE_FOLDER_ID from '@salesforce/label/c.drive_folder_id';

export default class FileUploadResumable extends LightningElement {
    @track fileName = "No File Selected";
    @track errorMessage = "";
    @track isSubmitDisabled = true;
    @track selectedFiles = [];
    @track isLoading = false; // Controls spinner visibility

    fileHandler(event) {
        const files = event.target.files;
        if (files.length > 0) {
            this.selectedFiles = [...files];
            this.fileName = files[0].name;
            this.isSubmitDisabled = false;
            this.buildFile();
        }
    }

    buildFile() {
        const fileReader = new FileReader();
        fileReader.readAsDataURL(this.selectedFiles[0]);
        fileReader.onload = () => {
            let base64 = 'base64,';
            let content = fileReader.result.indexOf(base64) + base64.length;
            this.selectedFiles = [{
                Title: this.selectedFiles[0].name,
                VersionData: fileReader.result.substring(content)
            }];
        };
    }

    async processSelectedFile() {
        console.log('processSelectedFile');
        this.isLoading = true; // Start spinner
        this.errorMessage = ""; // Clear previous errors

        try {
            const promises = this.selectedFiles.map(async (fileObject) => {
                const byteArray = this.base64ToUint8Array(fileObject.VersionData);
                const fileExtension = fileObject.Title.split('.').pop().toLowerCase();
                const mimeType = this.selectedFiles[0].type || 'application/octet-stream';
                this.file = new File([byteArray], fileObject.Title, { type: mimeType });
                await this.sendFileToGoogleDrive();
            });

            await Promise.all(promises); // Ensure all files are uploaded before showing success message

            // Show success toast if all files uploaded
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Success',
                    message: 'File uploaded successfully',
                    variant: 'success',
                })
            );

            // Reset file selection after upload
            this.fileName = "No File Selected";
            this.isSubmitDisabled = true;
            this.selectedFiles = [];
        } catch (error) {
            console.error(error);
            this.errorMessage = 'File upload failed. Please try again.';
        } finally {
            this.isLoading = false; // Stop spinner after upload
        }
    }

    base64ToUint8Array(base64) {
        const binaryString = atob(base64);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
        }
        return bytes;
    }

    async sendFileToGoogleDrive() {
        console.log('sendFileToGoogleDrive method called');
        const fileTitle = this.file.name;
        const fileContentType = this.file.type;
        const uploadUrl = await this.initiateResumableUpload(fileTitle, fileContentType);
        await this.uploadFileChunks(uploadUrl);
    }

    async initiateResumableUpload(fileTitle, fileContentType) {
        console.log('initiateResumableUpload method called');
        const accessToken = await this.getGoogleAccessToken();
        const folderId = DRIVE_FOLDER_ID;

        const metadata = {
            name: fileTitle,
            mimeType: fileContentType,
            parents: [folderId],
        };

        const requestOptions = {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json; charset=UTF-8',
                'X-Upload-Content-Type': fileContentType,
            },
            body: JSON.stringify(metadata),
        };

        const response = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable', requestOptions);
        if (!response.ok) {
            throw new Error('Error initiating resumable upload session');
        }

        return response.headers.get('location');
    }

    async uploadFileChunks(uploadUrl) {
        const chunkSize = 26214400; // 25MB chunk size
        let fileSize = this.file.size;
        let bytesUploaded = 0;

        while (bytesUploaded < fileSize) {
            const chunk = this.file.slice(bytesUploaded, bytesUploaded + chunkSize);
            const requestOptions = {
                method: 'PUT',
                headers: {
                    'Content-Range': `bytes ${bytesUploaded}-${bytesUploaded + chunk.size - 1}/${fileSize}`,
                },
                body: chunk,
            };

            const response = await fetch(uploadUrl, requestOptions);
            if (response.status === 308) {
                bytesUploaded += chunk.size;
            } else if (response.status === 200 || response.status === 201) {
                console.log("File uploaded successfully");
                break;
            } else {
                throw new Error('Error uploading file chunks to Google Drive');
            }
        }
    }

    async getGoogleAccessToken() {
        console.log("Retrieving Google Access Token");
        const clientId = CLIENT_ID;
        const clientSecret = CLIENT_SECRET;
        const refreshToken = GOOGLE_DRIVE_REFRESH_TOKEN;

        const bodyRequest = new URLSearchParams();
        bodyRequest.append('client_id', clientId);
        bodyRequest.append('client_secret', clientSecret);
        bodyRequest.append('refresh_token', refreshToken);
        bodyRequest.append('grant_type', 'refresh_token');

        const requestOptions = {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: bodyRequest,
        };

        try {
            const response = await fetch('https://oauth2.googleapis.com/token', requestOptions);
            const responseData = await response.json();

            if (!response.ok) {
                throw new Error(`Error: ${responseData.error_description || 'Unable to retrieve access token'}`);
            }

            return responseData.access_token;
        } catch (error) {
            throw new Error('Error retrieving Google Access Token');
        }
    }
}