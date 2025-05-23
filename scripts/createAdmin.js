#!/usr/bin/env node

/**
 * Admin User Creation Script for Profundi Platform
 * 
 * This script creates an admin user in the Firebase system.
 * Run this script after setting up your Firebase project.
 * 
 * Usage: node scripts/createAdmin.js <email> <password>
 * Example: node scripts/createAdmin.js admin@yourdomain.com SecurePassword123
 */

const { initializeApp } = require('firebase/app');
const { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } = require('firebase/auth');
const { getFirestore, doc, setDoc, collection, addDoc } = require('firebase/firestore');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

// Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

async function createAdminUser(email, password) {
  try {
    console.log('🚀 Starting admin user creation process...');
    console.log(`📧 Email: ${email}`);
    
    // Step 1: Create user account
    console.log('\n📝 Step 1: Creating user account...');
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    console.log(`✅ User account created with UID: ${user.uid}`);

    // Step 2: Add to admins collection
    console.log('\n📝 Step 2: Adding to admins collection...');
    await addDoc(collection(db, 'admins'), {
      email: email,
      isAdmin: true,
      createdAt: new Date().toISOString(),
      uid: user.uid
    });
    console.log('✅ Added to admins collection');

    // Step 3: Create user profile
    console.log('\n📝 Step 3: Creating user profile...');
    await setDoc(doc(db, 'users', user.uid), {
      email: email,
      role: 'admin',
      isAdmin: true,
      createdAt: new Date().toISOString(),
      firstName: 'Admin',
      lastName: 'User',
      profileComplete: true
    });
    console.log('✅ User profile created');

    console.log('\n🎉 SUCCESS! Admin user created successfully!');
    console.log('\n📋 Admin Details:');
    console.log(`   Email: ${email}`);
    console.log(`   UID: ${user.uid}`);
    console.log(`   Role: admin`);
    console.log('\n🔐 Admin Access:');
    console.log('   Dashboard URL: /SecretOverlordCommandCenter');
    console.log('   Login with the email and password you provided');
    
    console.log('\n⚠️  IMPORTANT SECURITY NOTES:');
    console.log('   1. Store the admin credentials securely');
    console.log('   2. Consider enabling 2FA for admin accounts');
    console.log('   3. Update Firestore security rules with this UID if needed');
    console.log(`   4. Admin UID for security rules: ${user.uid}`);

    process.exit(0);

  } catch (error) {
    console.error('\n❌ Error creating admin user:', error.message);
    
    if (error.code === 'auth/email-already-in-use') {
      console.log('\n💡 The email is already registered. Trying to add admin privileges to existing user...');
      try {
        // Try to sign in and add admin privileges
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        // Add to admins collection
        await addDoc(collection(db, 'admins'), {
          email: email,
          isAdmin: true,
          createdAt: new Date().toISOString(),
          uid: user.uid
        });

        // Update user profile
        await setDoc(doc(db, 'users', user.uid), {
          role: 'admin',
          isAdmin: true
        }, { merge: true });

        console.log('✅ Successfully added admin privileges to existing user!');
        console.log(`   Admin UID: ${user.uid}`);
        
      } catch (updateError) {
        console.error('❌ Failed to update existing user:', updateError.message);
        console.log('\n💡 Manual steps required:');
        console.log('   1. Go to Firebase Console > Authentication');
        console.log('   2. Find the user and copy their UID');
        console.log('   3. Add document to "admins" collection with their UID');
      }
    } else if (error.code === 'auth/weak-password') {
      console.log('\n💡 Password should be at least 6 characters long');
    } else if (error.code === 'auth/invalid-email') {
      console.log('\n💡 Please provide a valid email address');
    }
    
    process.exit(1);
  }
}

// Main execution
function main() {
  const args = process.argv.slice(2);
  
  if (args.length !== 2) {
    console.log('❌ Invalid usage!');
    console.log('\n📖 Usage: node scripts/createAdmin.js <email> <password>');
    console.log('📖 Example: node scripts/createAdmin.js admin@yourdomain.com SecurePassword123');
    console.log('\n📋 Requirements:');
    console.log('   • Email must be valid format');
    console.log('   • Password must be at least 6 characters');
    console.log('   • .env file must be configured with Firebase credentials');
    process.exit(1);
  }

  const [email, password] = args;

  // Validate inputs
  if (!email.includes('@')) {
    console.log('❌ Invalid email format');
    process.exit(1);
  }

  if (password.length < 6) {
    console.log('❌ Password must be at least 6 characters long');
    process.exit(1);
  }

  // Check if environment variables are set
  if (!process.env.REACT_APP_FIREBASE_API_KEY) {
    console.log('❌ Firebase configuration not found!');
    console.log('💡 Make sure your .env file is configured with Firebase credentials');
    process.exit(1);
  }

  createAdminUser(email, password);
}

main();
