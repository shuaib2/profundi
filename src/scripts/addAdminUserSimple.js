// This script adds the admin user to the Firestore database
// Run this script once to set up the admin user

const { initializeApp } = require('firebase/app');
const { getFirestore, doc, setDoc } = require('firebase/firestore');
const { getAuth, signInWithEmailAndPassword } = require('firebase/auth');

// Your Firebase configuration - REPLACE THESE VALUES with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBhoL5gG_Bk0wO13j553RHokaZHjAhVHxI",
  authDomain: "connectfix-f92e2.firebaseapp.com",
  projectId: "connectfix-f92e2",
  storageBucket: "connectfix-f92e2.firebasestorage.app",
  messagingSenderId: "797714888313",
  appId: "1:797714888313:web:e3577dc594a4421dff06a8"
};

// Admin user credentials - REPLACE THESE VALUES with your admin credentials
const adminEmail = 'shuaibevans786@gmail.com'; // Replace with your admin email
const adminPassword = 'N0t3@syT0G3t'; // Replace with your admin password

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

async function addAdminUser() {
  try {
    console.log('Attempting to sign in as admin user...');
    
    // Sign in with admin credentials
    const userCredential = await signInWithEmailAndPassword(auth, adminEmail, adminPassword);
    const user = userCredential.user;
    
    console.log('Signed in as admin user:', user.email);
    console.log('Admin UID:', user.uid);
    
    // Add the user to the admins collection
    await setDoc(doc(db, 'admins', user.uid), {
      email: user.email,
      createdAt: new Date().toISOString(),
      isAdmin: true
    });
    
    console.log('Admin user added to Firestore successfully!');
    
    // Instructions for updating code
    console.log('\n=== IMPORTANT: NEXT STEPS ===');
    console.log('1. Update firestore.rules with this UID:');
    console.log(`   request.auth.uid == '${user.uid}'`);
    console.log('2. Update Navbar.js and AdminDashboard.js with this UID');
    console.log('3. Deploy the updated rules: firebase deploy --only firestore:rules');
    
  } catch (error) {
    console.error('Error adding admin user:', error);
    console.log('\nTROUBLESHOOTING:');
    console.log('1. Make sure your Firebase config values are correct');
    console.log('2. Make sure the admin user exists in Firebase Authentication');
    console.log('3. Make sure the admin credentials are correct');
  }
}

// Run the function
addAdminUser();
