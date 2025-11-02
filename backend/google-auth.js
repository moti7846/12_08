const { google } = require('googleapis');

// IMPORTANT: You must generate your own credentials from the Google Cloud Console.
// 1. Go to https://console.cloud.google.com/
// 2. Create a new project.
// 3. Enable the "Google Drive API".
// 4. Create an OAuth 2.0 Client ID for a "Web application".
// 5. Add "http://localhost:3001/oauth2callback" as an authorized redirect URI.
// 6. Download the JSON file with your credentials and place the values in a .env file.

require('dotenv').config();

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const REDIRECT_URI = 'http://localhost:3001/oauth2callback';

const oAuth2Client = new google.auth.OAuth2(
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  REDIRECT_URI
);

function getAuthUrl() {
  const scopes = [
    'https://www.googleapis.com/auth/drive.file'
  ];
  return oAuth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: scopes,
  });
}

async function getTokens(code) {
  const { tokens } = await oAuth2Client.getToken(code);
  oAuth2Client.setCredentials(tokens);
  return tokens;
}

module.exports = {
  getAuthUrl,
  getTokens,
  oAuth2Client,
};
