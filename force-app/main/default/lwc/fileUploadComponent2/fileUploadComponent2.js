// Importing necessary modules
import { LightningElement, api, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import CLIENT_ID from '@salesforce/label/c.ClientId';
import CLIENT_SECRET from '@salesforce/label/c.Client_Srecret';
import GOOGLE_DRIVE_REFRESH_TOKEN from '@salesforce/label/c.GoogleDriveRefreshToken';
import DRIVE_FOLDER_ID from '@salesforce/label/c.drive_folder_id';
import GoogleDriveApiEndPoint from '@salesforce/label/c.GoogleDriveApiEndPoint';
import GoogleAccessToken from '@salesforce/label/c.GoogleAccessToken';

const SUPPORTED_FILES = ['zip', 'pdf']; // Supported file formats

export default class FileUploadComponent2 extends LightningElement {
  @track fileName = "No File Selected";
  @track errorMessage = "";
  @api recordId;
  @track isSubmitDisabled = true;
  @track selectedFiles = []; 

  // Method that returns accepted formats
  get acceptedFormats() {
    return SUPPORTED_FILES.map(format => `.${format.toLowerCase()}`);
  }

  // File handler method
  fileHandler(event) {
    console.log("File handler method triggered");
    const files = event.target.files;
    if (files.length > 0) {
      this.selectedFiles = [...files]; 
      this.validateDocument(files[0]) && this.buildFile();
    }
  }

  // Method for document validation
  validateDocument(file) {
    console.log("Validating document");
    let documentField = this.template.querySelector(".document");
    let fileSize = file.size; // size in bytes
    let maxSize = 300 * 1024 * 1024; // 10 MB in bytes
    let fileExtension = file.name.split(".").pop();

    // Check file size
    if (fileSize > maxSize) {
      documentField.setCustomValidity("File size exceeds 10 MB");
      this.isSubmitDisabled = true;
    } 
    // Check file type
    else if (!SUPPORTED_FILES.includes(fileExtension.toLowerCase())) {
      documentField.setCustomValidity("File format not supported");
      this.isSubmitDisabled = true;
    } 
    // Valid file
    else {
      documentField.setCustomValidity("");
      this.fileName = file.name;
      this.isSubmitDisabled = false;
      return true;
    }

    documentField.reportValidity();
    this.fileName = '';
    return false;
  }

  // Method for building the file
  buildFile() {
    console.log("Building file");
    let processedFiles = []; 
    let filesProcessed = 0;

    for (let i = 0; i < this.selectedFiles.length; i++) {
      let fileReader = new FileReader();
      fileReader.readAsDataURL(this.selectedFiles[i]);

      fileReader.onload = () => {
        let base64 = 'base64,';
        let content = fileReader.result.indexOf(base64) + base64.length;
        let fileContents = fileReader.result.substring(content);

        processedFiles.push({
          Title: this.selectedFiles[i].name,
          VersionData: fileContents
        });

        if (++filesProcessed === this.selectedFiles.length) {
          this.selectedFiles = processedFiles;
          console.log("File successfully built");
          
        }
      };
    }
  }

  processSelectedFile() {
    console.log("File method triggered");
    this.selectedFiles.forEach((fileObject) => {
        // Convert files from base64 to byte array and set file properties
        const byteArray = this.base64ToUint8Array(fileObject.VersionData);
        const fileExtension = fileObject.Title.split('.').pop().toLowerCase();
        const mimeType = fileExtension === 'pdf' ? 'application/pdf' : 'application/zip';
        this.file = new File([byteArray], fileObject.Title, { type: mimeType });
        console.log("Sending file to Google Drive");
        this.sendFileToGoogleDrive(); // Upload file
    });
}


  // Converts a base64 string into a Uint8Array
  base64ToUint8Array(base64) {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  }

  // Sends a file to Google Drive
  async sendFileToGoogleDrive() {
    console.log("File reader is loading file");
    const fileReader = new FileReader();
    fileReader.onload = async () => {
      const base64FileData = fileReader.result.split(',')[1];
      const fileTitle = this.file.name;
      const fileContentType = this.file.type;

      // Upload file to Google Drive
      console.log("Uploading file to Google Drive");
      const fileId = await this.uploadFileToGoogleDrive(fileTitle, base64FileData, fileContentType);
      
      // Dispatch a success event
      console.log("Dispatching success event");
      this.dispatchEvent(
        new ShowToastEvent({
          title: 'Success',
          message: 'File uploaded Successfully',
          variant: 'success'
        })
      );
    };
    fileReader.readAsDataURL(this.file);
  }

  // Upload file to Google Drive
async uploadFileToGoogleDrive(fileTitle, base64FileData, fileContentType) {
  console.log("Retrieving Google Access Token");
  const accessToken = await this.getGoogleAccessToken();
  const folderId = DRIVE_FOLDER_ID;
  const boundary = '----------9889464542212';
  const delimiter = `\r\n--${boundary}\r\n`;
  const close_delim = `\r\n--${boundary}--\r\n`;

  // Set metadata for the file
  const metadata = {
    name: fileTitle, // Use 'name' instead of 'title' for the Drive API v3
    mimeType: fileContentType,
    parents: [folderId], // Use the folder ID directly in the array
  };

  // Prepare the multipart request body
  const multipartRequestBody =
    delimiter +
    'Content-Type: application/json\r\n\r\n' +
    JSON.stringify(metadata) +
    delimiter +
    'Content-Type: ' + fileContentType + '\r\n' +
    'Content-Transfer-Encoding: base64\r\n' +
    '\r\n' +
    base64FileData +
    close_delim;

  // Set request options
  const requestOptions = {
    method: 'POST',
    headers: {
      'Content-Type': `multipart/mixed; boundary="${boundary}"`,
      'Authorization': `Bearer ${accessToken}`,
    },
    body: multipartRequestBody,
  };

  // Send the request and process the response
  console.log("Sending request to Google Drive API");
  const response = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', requestOptions);
  
  if (!response.ok) {
    throw new Error('Error uploading file to Google Drive');
  }
  
  const responseData = await response.json();
  console.log("Response data received from Google Drive API", responseData);
  return responseData.id;
}


  // Retrieves a Google Access Token
 async getGoogleAccessToken() {
    console.log("Retrieving Google Access Token");
    const clientId = CLIENT_ID;
    const clientSecret = CLIENT_SECRET;
    const refreshToken = GOOGLE_DRIVE_REFRESH_TOKEN;

    console.log('CLIENT_ID : ',CLIENT_ID);
    console.log('CLIENT_SECRET : ',CLIENT_SECRET);
    console.log('GOOGLE_DRIVE_REFRESH_TOKEN : ',GOOGLE_DRIVE_REFRESH_TOKEN);


    // Prepare the body of the request
    const bodyRequest = new URLSearchParams();
    bodyRequest.append('client_id', clientId);
    bodyRequest.append('client_secret', clientSecret);
    bodyRequest.append('refresh_token', refreshToken);
    bodyRequest.append('grant_type', 'refresh_token');

    // Set request options
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: bodyRequest,
    };
 
    // Send the request and process the response
    console.log("Sending request to retrieve access token");
    try {
        const response = await fetch('https://oauth2.googleapis.com/token', requestOptions);
        const responseData = await response.json();

        if (!response.ok) {
            console.error('Error retrieving Google Access Token', JSON.stringify(responseData));
            throw new Error(`Error: ${responseData.error_description || 'Unable to retrieve access token'}`);
        }

        console.log("Access token retrieved", responseData.access_token);
        return responseData.access_token;

    } catch (error) {
        console.error('Error during token retrieval:', JSON.stringify(error));
        throw new Error('Error retrieving Google Access Token');
    }
}

}