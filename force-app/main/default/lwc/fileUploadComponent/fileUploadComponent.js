import { LightningElement, track, api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import uploadFile from '@salesforce/apex/GoogleOAuthController.uploadFile';
import createContent from '@salesforce/apex/GoogleOAuthController.createContent';

import DRIVE_FOLDER_ID from '@salesforce/label/c.drive_folder_id';


const SUPPORTED_FILES = ['zip', 'pdf'];  // Supported file formats

export default class GoogleDriveFileUploader extends LightningElement {
    @track fileName = "No File Selected";
    @track errorMessage = "";
    @api recordId;
    @track isSubmitDisabled = true;
    @track selectedFiles = []; 
    folderId = DRIVE_FOLDER_ID;
    CHUNK_SIZE = 1 * 1024 * 1024;

    // Method that returns accepted formats
    get acceptedFormats() {
        return SUPPORTED_FILES.map(format => `.${format.toLowerCase()}`);
    }

    // Handle file selection
    fileHandler(event) {
        const files = event.target.files;
        if (files.length > 0) {
            this.selectedFiles = [...files]; 
            if (this.validateDocument(files[0])) {
                this.fileName = files[0].name;
                this.isSubmitDisabled = false;
            } else {
                this.fileName = 'No File Selected';
                this.isSubmitDisabled = true;
            }
        }
    }

    // Validate file size and type
    validateDocument(file) {
        const fileExtension = file.name.split('.').pop().toLowerCase();
        const maxSize = 20 * 1024 * 1024;  // 10 MB limit
        if (file.size > maxSize) {
            this.errorMessage = "File size exceeds 10 MB";
            return false;
        } else if (!SUPPORTED_FILES.includes(fileExtension)) {
            this.errorMessage = "Unsupported file format";
            return false;
        }
        this.errorMessage = "";
        return true;
    }

    // Process selected file
    processSelectedFile() {

        console.log('processSelectedFile method called');
        if (this.selectedFiles.length === 0) {
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error',
                    message: 'No file selected',
                    variant: 'error'
                })
            );
            return;
        }

        const file = this.selectedFiles[0];
        const fileReader = new FileReader();
        fileReader.readAsDataURL(file);

        fileReader.onload = () => {

            console.log('file loaded successfully');

            const base64 = 'base64,';
            const content = fileReader.result.indexOf(base64) + base64.length;
            const fileContents = fileReader.result.substring(content);

            uploadFileInChunks(fileContents);

            // Call Apex to upload the file
            uploadFile({
                fileName: file.name,
                fileContents: fileContents,
                mimeType: file.type,
                folderId: this.folderId,
                chunkSize: this.CHUNK_SIZE
            })
            .then(result => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'File uploaded successfully: ' + result,
                        variant: 'success'
                    })
                );
            })
            .catch(error => {

                console.log('error : ',error);
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error',
                        message: 'File upload failed: ' + error.body.message,
                        variant: 'error'
                    })
                );
            });
        };

        fileReader.onerror = () => {
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error',
                    message: 'File reading failed',
                    variant: 'error'
                })
            );
        };
    }


    uploadFileInChunks(fileContents) {
        let recordId = null;
        let start = 0;
        let end = this.CHUNK_SIZE;
        let chunkNumber = 1;
    
        const fileSize = fileContents.length;
        const totalChunks = Math.ceil(fileSize / this.CHUNK_SIZE);
    
        const uploadChunk = (chunk) => {
            console.log(`Uploading chunk ${chunkNumber} of ${totalChunks}`);
            
            // Call server-side Apex method to upload the chunk
            createContent({ fileContents: chunk, recordId: recordId })
            .then(result => {
                recordId = result;  // Store the recordId for subsequent chunks
                console.log(`Chunk ${chunkNumber} uploaded successfully: ${result}`);
    
                // Show progress to the user
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: `Chunk ${chunkNumber} of ${totalChunks} uploaded successfully`,
                        variant: 'success'
                    })
                );
    
                chunkNumber++; // Increment the chunk number
    
                // Move to the next chunk
                start = end;
                end = start + this.CHUNK_SIZE;
    
                if (start < fileSize) {
                    // Upload the next chunk
                    uploadChunk(fileContents.slice(start, end));
                } else {
                    // All chunks uploaded
                    console.log('All chunks uploaded successfully.');
                    this.dispatchEvent(
                        new ShowToastEvent({
                            title: 'Success',
                            message: 'File uploaded successfully.',
                            variant: 'success'
                        })
                    );
                }
            })
            .catch(error => {
                console.error(`Error uploading chunk ${chunkNumber}:`, error);
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error',
                        message: `Chunk ${chunkNumber} upload failed: ${error.body.message}`,
                        variant: 'error'
                    })
                );
            });
        };
    
        // Start uploading the first chunk
        uploadChunk(fileContents.slice(start, end));
    }
    



//   // Sends a file to Google Drive
//   async sendFileToGoogleDrive() {
//     console.log("Preparing to upload file to Google Drive");
//     const base64FileData = this.selectedFiles[0].VersionData; // Get base64 data from the first file
//     const fileTitle = this.file.name;
//     const fileContentType = this.file.type;

//     // Upload file to Google Drive
//     console.log("Uploading file to Google Drive");
//     const fileId = await this.uploadFileToGoogleDrive(fileTitle, base64FileData, fileContentType);
    
//     // Dispatch a success event
//     console.log("Dispatching success event");
//     this.dispatchEvent(
//       new ShowToastEvent({
//         title: 'Success',
//         message: 'File uploaded Successfully',
//         variant: 'success'
//       })
//     );
//   }

// async uploadFileToGoogleDrive(fileTitle, base64FileData, fileContentType) {
//     try {
//         const accessToken = await this.getAccessToken(); // Ensure the access token is retrieved
//         console.log('accessToken:', accessToken);

//         const folderId = DRIVE_FOLDER_ID;
//         const boundary = '----------9889464542212';
        
//         const metadata = {
//             name: fileTitle,
//             mimeType: fileContentType,
//             parents: [folderId],
//         };

//         const multipartRequestBody = [
//             `--${boundary}`,
//             'Content-Type: application/json; charset=UTF-8',
//             '',
//             JSON.stringify(metadata),
//             `--${boundary}`,
//             `Content-Type: ${fileContentType}`,
//             'Content-Transfer-Encoding: base64',
//             '',
//             base64FileData,
//             `--${boundary}--`,
//         ].join('\r\n');

//         const requestOptions = {
//             method: 'POST',
//             headers: {
//                 'Content-Type': `multipart/related; boundary="${boundary}"`,
//                 Authorization: `Bearer ${accessToken}`,
//             },
//             body: multipartRequestBody,
//         };

//         const uploadUrl = 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart';
//         const response = await fetch(uploadUrl, requestOptions);
        
//         // Check for HTTP errors
//         if (!response.ok) {
//             const errorText = await response.text();
//             console.error("Error response from Google Drive API:", errorText);
//             throw new Error('Error uploading file to Google Drive: ' + errorText);
//         }

//         const responseData = await response.json();
//         return responseData.id; // Return the file ID on success

//     } catch (error) {
//         // Capture additional details about the error
//         const errorDetails = {
//             message: error.message,
//             name: error.name,
//             stack: error.stack,
//             lineNumber: (error.stack) ? error.stack.split('\n')[1].trim() : 'Unknown',
//             timestamp: new Date().toISOString()
//         };

//         // Log detailed error information
//         console.error("An error occurred during the file upload:", JSON.stringify(errorDetails));

//         // Optionally, you can throw the error again if you want to handle it further up the call chain
//         throw error; // Uncomment this line if you want to propagate the error
//     }
// }



 // Retrieves a Google Access Token
// async getGoogleAccessToken() {
//     console.log("Retrieving Google Access Token");
//     const clientId = CLIENT_ID;
//     const clientSecret = CLIENT_SECRET;
//     const refreshToken = GOOGLE_DRIVE_REFRESH_TOKEN;

//     console.log("Client ID:", clientId);
//     console.log("Client Secret:", clientSecret);
//     console.log("Refresh Token:", refreshToken);

//     // Prepare the body of the request
//     const bodyRequest = new URLSearchParams();
//     bodyRequest.append('client_id', clientId);
//     bodyRequest.append('client_secret', clientSecret);
//     bodyRequest.append('refresh_token', refreshToken);
//     bodyRequest.append('grant_type', 'refresh_token');

//     // Set request options
//     const requestOptions = {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/x-www-form-urlencoded',
//       },
//       body: bodyRequest,
//     };

//     try {
//         // Send the request and process the response
//         console.log("Sending request to retrieve access token");
//         const response = await fetch(GoogleAccessToken, requestOptions);

//         // Check if the response is OK (status code 200-299)
//         if (!response.ok) {
//             const errorResponse = await response.text();
//             console.error("Error response from Google:", errorResponse);
//             throw new Error(`Failed to retrieve token. Status: ${response.status}`);
//         }

//         // Parse and return the access token
//         const responseData = await response.json();
//         console.log("Access token retrieved:", responseData.access_token);
//         return responseData.access_token;
//     } catch (error) {
//         console.error("Error during token retrieval:", error);
//         //throw error;  // Rethrow the error to handle it upstream
//     }
// }

//     getAccessToken() {
//     return refreshAccessToken()
//         .then(result => {
//             console.log('result:', result);
//             // If result is already a JSON object, no need to parse it.
//             // If it's a string, use JSON.parse
//             const responseObj = typeof result === 'string' ? JSON.parse(result) : result;
//             console.log('Access token:', responseObj.access_token);
//             const accessToken = responseObj.access_token;
//             return accessToken; // Return the access token
//         })
//         .catch(error => {
//             console.error('Error:', JSON.stringify(error));
//             throw new Error('Failed to get access token'); // Throw an error to propagate it
//         });
// }

}