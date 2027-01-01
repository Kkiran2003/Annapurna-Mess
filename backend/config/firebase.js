const { initializeApp, applicationDefault, getApps } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

const app = getApps().length
    ? getApps()[0]
    : initializeApp({
        credential: applicationDefault()
    });

const adminAuth = getAuth(app);

module.exports = adminAuth;