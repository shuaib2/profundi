# 🚀 Profundi – Complete Service Marketplace Platform

**A production-ready, full-stack service provider booking platform designed for the South African market.**

Profundi is a comprehensive web application that connects clients with verified service providers. Built with modern technologies and designed for scalability, this platform includes everything needed to launch and operate a successful service marketplace business.

---

## 💰 **Business Value**

- **Ready-to-launch platform** - No development time needed
- **Proven architecture** - Built with scalable, modern technologies
- **Market-focused** - Designed specifically for South African market
- **Multiple revenue streams** - Subscription model + potential commission fees
- **Professional grade** - Production-ready code with security features

---

## ✨ **Complete Feature Set**

### **👥 User Management**
- **3 User Types:** Customers, Service Providers, Administrators
- **Secure Registration** with email verification and security questions
- **Document Verification** for service providers (ID upload required)
- **Profile Management** with image uploads and detailed information
- **Role-based Access Control** with different permissions per user type

### **💼 Service Provider Features**
- **Professional Profiles** with photos, skills, and location
- **Availability Management** - Set working days and hours
- **Service Catalog** - Create and manage service offerings
- **Booking Management** - Accept/decline booking requests
- **Reliability Scoring** - Automatic scoring based on performance
- **Document Verification** - ID and certification uploads

### **🛒 Customer Features**
- **Advanced Search & Filtering** by location, profession, ratings
- **Subscription Model** - R35/month for booking access
- **Booking System** with date/time selection and location
- **Review & Rating System** for service providers
- **Booking History** and management
- **Real-time Notifications** for booking updates

### **⚙️ Admin Dashboard**
- **Complete Platform Management** via `/SecretOverlordCommandCenter`
- **Provider Verification** - Approve/reject service provider applications
- **User Management** - Suspend/reinstate accounts
- **Booking Oversight** - Handle disputes and cancellation requests
- **Analytics Dashboard** - View platform statistics and metrics
- **Notification Management** - Send platform-wide communications

### **🔧 Technical Features**
- **File Upload System** - Secure PHP backend for images and documents
- **Real-time Notifications** - Firebase-powered notification system
- **Responsive Design** - Mobile-friendly interface
- **Security Features** - Input validation, secure file handling
- **Universal URL Handling** - Works in development and production
- **Error Handling** - Comprehensive error management

---

## 🛠 **Technology Stack**

- **Frontend:** React 19, React Router, Modern CSS, React Icons
- **Backend:** Firebase (Firestore, Auth, Functions), PHP
- **Database:** Firebase Firestore (NoSQL, real-time)
- **Authentication:** Firebase Auth with custom security questions
- **File Storage:** PHP backend with organized directory structure
- **Hosting Ready:** Optimized for web hosting deployment

---

## 📁 **Project Architecture**

```
profundi/
├── 📂 public/                 # Static assets and PHP backend
│   ├── upload.php            # File upload handler
│   └── images/               # Default images
├── 📂 src/
│   ├── 📂 components/        # Reusable UI components
│   ├── 📂 contexts/          # React context providers
│   ├── 📂 hooks/             # Custom React hooks
│   ├── 📂 models/            # Business logic and Firebase operations
│   ├── 📂 pages/             # Main application pages
│   ├── 📂 utils/             # Utility functions
│   ├── App.js                # Main application component
│   └── firebase.js           # Firebase configuration
├── 📂 functions/             # Firebase Cloud Functions
├── .env.example              # Environment variables template
├── package.json              # Dependencies and scripts
└── README.md                 # This documentation
```

---

## 🚀 **Quick Start Guide**

### **1. Prerequisites**
- Node.js (v14 or higher)
- Firebase account
- Web hosting with PHP support
- Domain name

### **2. Installation**

```bash
# Clone the repository
git clone https://github.com/shuaib2/profundi.git
cd profundi

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your Firebase credentials
```

### **3. Firebase Setup**

1. **Create Firebase Project:**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create new project
   - Enable Firestore Database
   - Enable Authentication (Email/Password)
   - Enable Cloud Functions

2. **Configure Authentication:**
   - Enable Email/Password sign-in method
   - Set up authorized domains for production

3. **Set up Firestore Security Rules:**
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       // Users can read/write their own data
       match /users/{userId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }

       // Service providers can read/write their own data
       match /serviceProviders/{providerId} {
         allow read: if request.auth != null;
         allow write: if request.auth != null && request.auth.uid == providerId;
       }

       // Bookings - users can manage their own bookings
       match /bookings/{bookingId} {
         allow read, write: if request.auth != null &&
           (request.auth.uid == resource.data.userId ||
            request.auth.uid == resource.data.providerId);
       }

       // Admin access - replace YOUR_ADMIN_UID with actual admin UID
       match /{document=**} {
         allow read, write: if request.auth != null &&
           request.auth.uid == 'YOUR_ADMIN_UID_HERE';
       }
     }
   }
   ```

### **4. Environment Configuration**

Edit your `.env` file:
```env
REACT_APP_FIREBASE_API_KEY=your_api_key_here
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_GOOGLE_MAPS_API_KEY=your_maps_key_here
```

### **5. Production Deployment**

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Upload to your web server:**
   - Upload `build/` folder contents to your domain root
   - Upload `upload.php` to your domain root
   - Create `uploads/` directory with write permissions (755)

3. **Update upload.php:**
   ```php
   $allowedOrigins = [
       'https://yourdomain.com',
       'https://www.yourdomain.com'
   ];
   ```

4. **Create your first admin user:**
   ```bash
   npm run create-admin admin@yourdomain.com SecurePassword123
   ```

---

## 👨‍💼 **Admin Management Guide**

### **Creating Admin Users**

Use the included admin creation script to easily set up admin accounts:

1. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Run the admin creation script:**
   ```bash
   npm run create-admin admin@yourdomain.com SecurePassword123
   ```

   Or directly:
   ```bash
   node scripts/createAdmin.js admin@yourdomain.com SecurePassword123
   ```

3. **Script will automatically:**
   - Create the user account in Firebase Auth
   - Add admin privileges to Firestore
   - Set up the user profile with admin role
   - Display the admin UID for security rules

4. **Access admin dashboard** at `/SecretOverlordCommandCenter`

### **Script Features:**
- ✅ **Automatic setup** - No manual Firebase console work needed
- ✅ **Error handling** - Handles existing users gracefully
- ✅ **Validation** - Checks email format and password strength
- ✅ **Security info** - Provides UID for security rules
- ✅ **User-friendly** - Clear success/error messages

### **Admin Capabilities**

- **Provider Verification:** Approve/reject service provider applications
- **User Management:** View all users, suspend/reinstate accounts
- **Booking Oversight:** Handle cancellation requests and disputes
- **Platform Analytics:** View registration, booking, and revenue metrics
- **Content Moderation:** Manage reviews and reported content

---

## 💳 **Revenue Model & Payment Integration**

### **Current Implementation**
- **Subscription Model:** R35/month for customers to book services
- **Freemium Access:** Users can browse providers without subscription
- **Provider Registration:** Free for service providers

### **⚠️ Payment Integration Required**

**This platform includes a complete booking and subscription system with simulated payments for demonstration purposes.**

#### **Before Production Launch:**
- **Payment Gateway Integration** - Choose and integrate a real payment processor
- **Webhook Setup** - Configure payment confirmation webhooks
- **Testing** - Test all payment flows in sandbox environment
- **Compliance** - Ensure PCI compliance for payment handling

#### **Estimated Integration Time:** 2-4 weeks for experienced developer

---

## 💰 **Payment Integration Guide**

### **Recommended Payment Providers for South Africa**

#### **🇿🇦 Local Providers (Recommended)**
- **[PayFast](https://www.payfast.co.za/)** - Leading South African payment gateway
  - Easy integration with PHP/JavaScript
  - Supports all major SA banks and cards
  - Instant EFT and credit card processing
  - Local support and ZAR native

- **[PayGate](https://www.paygate.co.za/)** - Established SA payment processor
  - Enterprise-grade security
  - Multiple payment methods
  - Good for high-volume transactions

- **[Ozow](https://ozow.com/)** - Instant EFT specialist
  - Real-time bank transfers
  - Lower fees than card payments
  - Growing popularity in SA market

#### **🌍 International Providers**
- **[Stripe](https://stripe.com/)** - Global platform with ZAR support
  - Excellent developer experience
  - Comprehensive documentation
  - Advanced features and analytics

### **Integration Points**

#### **1. Subscription Payments** (`src/pages/SubscriptionPage.js`)

**Current Simulated Code:**
```javascript
// Lines 74-80 - Replace this simulated payment:
await new Promise(resolve => setTimeout(resolve, 2000));
const paymentData = {
  paymentMethod: 'credit_card',
  paymentId: 'sim_' + Math.random().toString(36).substring(2, 15)
};
```

**Real Integration Example (PayFast):**
```javascript
// Install: npm install payfast-nodejs
import PayFast from 'payfast-nodejs';

const payfast = new PayFast({
  merchantId: process.env.PAYFAST_MERCHANT_ID,
  merchantKey: process.env.PAYFAST_MERCHANT_KEY,
  sandbox: process.env.NODE_ENV !== 'production'
});

const paymentData = await payfast.createPayment({
  amount: 35.00,
  item_name: 'Monthly Subscription',
  return_url: `${window.location.origin}/subscription-success`,
  cancel_url: `${window.location.origin}/subscription-cancel`,
  notify_url: `${window.location.origin}/api/payfast-webhook`
});
```

#### **2. Booking Payments** (`src/pages/PaymentPage.js`)

**Current Simulated Code:**
```javascript
// Lines 80-91 - Replace this simulated payment:
await new Promise(resolve => setTimeout(resolve, 2000));
paymentId: 'sim_' + Math.random().toString(36).substring(2, 15)
```

**Real Integration Example:**
```javascript
const bookingPayment = await payfast.createPayment({
  amount: 35.00,
  item_name: `Booking Fee - ${provider.firstName} ${provider.lastName}`,
  custom_str1: bookingId, // Pass booking ID for webhook processing
  return_url: `${window.location.origin}/booking-confirmation/${bookingId}`,
  cancel_url: `${window.location.origin}/payment/${bookingId}`,
  notify_url: `${window.location.origin}/api/booking-webhook`
});
```

#### **3. Required Environment Variables**

Add to your `.env` file:
```env
# Payment Provider Configuration
PAYFAST_MERCHANT_ID=your_merchant_id
PAYFAST_MERCHANT_KEY=your_merchant_key
PAYFAST_PASSPHRASE=your_passphrase

# Or for Stripe:
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

#### **4. Webhook Implementation**

Create webhook endpoints to handle payment confirmations:

**For Subscriptions** (`/api/payfast-webhook`):
```javascript
// Verify payment and update subscription status
const { renewSubscription } = require('./src/models/subscriptionModel');

app.post('/api/payfast-webhook', async (req, res) => {
  // Verify PayFast signature
  if (payfast.validateSignature(req.body)) {
    const { payment_status, custom_str1: userId } = req.body;

    if (payment_status === 'COMPLETE') {
      await renewSubscription(userId, {
        paymentMethod: 'payfast',
        paymentId: req.body.pf_payment_id
      });
    }
  }
  res.status(200).send('OK');
});
```

**For Bookings** (`/api/booking-webhook`):
```javascript
// Update booking status after payment
app.post('/api/booking-webhook', async (req, res) => {
  if (payfast.validateSignature(req.body)) {
    const { payment_status, custom_str1: bookingId } = req.body;

    if (payment_status === 'COMPLETE') {
      // Update booking in Firestore
      await updateDoc(doc(db, 'bookings', bookingId), {
        status: 'confirmed',
        paymentStatus: 'completed',
        paymentId: req.body.pf_payment_id
      });
    }
  }
  res.status(200).send('OK');
});
```

### **Implementation Checklist**

#### **Phase 1: Setup (Week 1)**
- [ ] Choose payment provider and create merchant account
- [ ] Install payment provider SDK
- [ ] Set up sandbox/test environment
- [ ] Configure environment variables

#### **Phase 2: Integration (Week 2-3)**
- [ ] Replace simulated subscription payments
- [ ] Replace simulated booking payments
- [ ] Implement webhook endpoints
- [ ] Add payment status handling
- [ ] Update UI for real payment flows

#### **Phase 3: Testing (Week 4)**
- [ ] Test subscription payments in sandbox
- [ ] Test booking payments in sandbox
- [ ] Test webhook processing
- [ ] Test failed payment scenarios
- [ ] Verify Firestore updates

#### **Phase 4: Production**
- [ ] Switch to production payment credentials
- [ ] Deploy webhook endpoints
- [ ] Monitor payment processing
- [ ] Set up payment failure notifications

### **Security Considerations**

- **PCI Compliance:** Use payment provider's hosted checkout pages
- **Webhook Security:** Always verify payment provider signatures
- **Environment Variables:** Never commit payment credentials to Git
- **HTTPS Required:** All payment pages must use SSL certificates
- **Data Protection:** Store minimal payment information in your database

### **Cost Considerations**

#### **PayFast Fees (South Africa)**
- **Credit Cards:** 2.9% + R2.00 per transaction
- **Instant EFT:** 1.45% (min R2.00, max R10.00)
- **No monthly fees** for standard accounts

#### **Revenue Impact**
- **Subscription (R35):** ~R1.00 fee = R34.00 net revenue
- **Booking Fee (R35):** ~R1.00 fee = R34.00 net revenue
- **Monthly Revenue (100 users):** R3,400 net income

### **Expansion Opportunities**
- **Commission Fees:** Take percentage of booking value
- **Premium Listings:** Featured provider placements
- **Advertising Revenue:** Sponsored provider listings
- **Enterprise Plans:** Business accounts with multiple users

---

## 🔧 **Customization Guide**

### **Branding & Styling**
- **Colors:** Update CSS variables in `src/index.css`
- **Logo:** Replace images in `public/images/`
- **Company Info:** Update footer in `src/components/Footer.js`

### **Business Logic**
- **Professions:** Edit `src/utils/professionsList.js`
- **Subscription Pricing:** Update `src/pages/SubscriptionPage.js`
- **Reliability Scoring:** Modify `src/models/reliabilityModel.js`

### **Regional Adaptation**
- **Currency:** Update throughout codebase (currently ZAR)
- **Location Services:** Currently uses OpenStreetMap (no API key required)
- **Language:** All text can be easily translated

---

## 📊 **Platform Statistics**

The admin dashboard provides comprehensive analytics:

- **User Metrics:** Total users, new registrations, active users
- **Provider Metrics:** Total providers, pending verifications, active providers
- **Booking Metrics:** Total bookings, recent bookings, cancellation rates
- **Revenue Tracking:** Subscription revenue, conversion rates
- **Performance Monitoring:** Platform usage statistics

---

## 🔒 **Security Features**

- **Input Validation:** All user inputs are validated and sanitized
- **File Upload Security:** Restricted file types and size limits
- **Authentication:** Firebase Auth with email verification
- **Authorization:** Role-based access control
- **Data Protection:** Firestore security rules
- **CORS Protection:** Configured for production domains

---

## 🚀 **Scaling Considerations**

### **Current Capacity**
- **Firebase Firestore:** Handles millions of documents
- **Firebase Auth:** Supports unlimited users
- **File Storage:** Limited by hosting provider

### **Scaling Options**
- **CDN Integration:** For faster file delivery
- **Database Optimization:** Implement data archiving
- **Caching:** Add Redis for frequently accessed data
- **Load Balancing:** Multiple server instances

---

## 📞 **Support & Maintenance**

### **Monitoring**
- **Firebase Console:** Monitor database usage and performance
- **Error Tracking:** Built-in error handling and user feedback
- **Analytics:** Track user behavior and platform usage

### **Updates**
- **Dependencies:** Regular npm package updates
- **Security:** Firebase handles most security updates automatically
- **Features:** Modular architecture allows easy feature additions

---

## 💼 **Business Deployment Checklist**

### **Pre-Launch**
- [ ] Set up Firebase project and configure security rules
- [ ] Configure domain and SSL certificate
- [ ] Test all user flows (registration, booking, payments)
- [ ] Set up admin accounts
- [ ] Configure email templates and notifications
- [ ] Test file upload functionality
- [ ] Set up monitoring and analytics

### **Launch**
- [ ] Deploy to production server
- [ ] Configure DNS settings
- [ ] Test all functionality in production
- [ ] Set up backup procedures
- [ ] Launch marketing campaigns

### **Post-Launch**
- [ ] Monitor user registrations and feedback
- [ ] Verify provider applications
- [ ] Handle customer support inquiries
- [ ] Analyze platform metrics
- [ ] Plan feature updates and improvements

---

## 📈 **Market Opportunity**

### **Target Market**
- **Primary:** South African service marketplace
- **Secondary:** Other emerging markets
- **Niche:** Community-focused service platforms

### **Competitive Advantages**
- **Local Focus:** Designed specifically for South African market
- **Community Support:** Includes underserved areas
- **Complete Solution:** Ready-to-launch platform
- **Modern Technology:** Built with latest web technologies
- **Scalable Architecture:** Can grow with your business

---

## 📄 **License & Ownership**

This is a complete, production-ready platform available for purchase. The buyer receives:

- **Full source code** with no restrictions
- **Complete documentation** and setup guides
- **All intellectual property rights**
- **Deployment assistance** and initial support
- **Customization guidance** for branding and features

---

## 🤝 **Contact Information**

For purchase inquiries, technical questions, or customization requests:

- **Platform Demo:** [Live Demo URL]
- **Technical Documentation:** This README
- **Support:** Available during transition period

---

**Ready to launch your service marketplace? This platform provides everything you need to start connecting service providers with customers in your market.** 🚀

- Built with [React](https://reactjs.org/), [Firebase](https://firebase.google.com/), and [PHP](https://www.php.net/).
- Icons by [React Icons](https://react-icons.github.io/react-icons/).
