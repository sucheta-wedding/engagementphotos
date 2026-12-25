// Settings for the Family Photo Finder. Edit the values between the quotes, save, and upload this file
// next to index.html. You can replace index.html any time without touching these settings.
window.APP_CONFIG = {
  FOLDER_URL: 'https://drive.google.com/drive/folders/1i_97UCWLPDEoXfIsuCm50LBIlHj3z8aK?usp=drive_link',        // the photographer's folder link
  FOLDER_URLS: ['https://drive.google.com/drive/folders/11DkYp33XHd6Q7O24inup3gvZ4LYorIkL?usp=drive_link'],
  API_KEY: 'AIzaSyBR4pazFigbnRZG8TTRhQ_URQeCNQg8ano',           // Google API key (Drive API)
  INDEX_FOLDER_URL: 'https://drive.google.com/drive/folders/1ho8quemf81-d6rRau92_ZgVMc-W_mC-w?usp=drive_link',  // YOUR "indexfolder" link in Drive (shared: anyone with the link can view)
  CLIENT_ID: '954437906602-bu1lnll86p1dlpegt684q775eke80r04.apps.googleusercontent.com',          // Google OAuth client ID, only needed by you (admin) to save the index
  MODEL: 'faceapi',  // 'insightface' (default), 'mobilefacenet' or 'faceres'
  MIN_FACE: 40,          // ignore faces smaller than this many pixels when indexing

  // Optional: lets people sign in with Google so their face fingerprint is remembered.
  // Paste the web-app config from Firebase (Project settings > Your apps). Leave as null to turn accounts off.
  FIREBASE: {
    apiKey: "AIzaSyA3pwfmu2r9x5b3HU4yngbCYTDUNgBEnJo",
    authDomain: "facerecog-bbed3.firebaseapp.com",
    projectId: "facerecog-bbed3",
    storageBucket: "facerecog-bbed3.firebasestorage.app",
    messagingSenderId: "256078737200",
    appId: "1:256078737200:web:db23488c42d4ca447062f5"
  }
};
