# San#Loc - Digital Tourist ID Web Application

A full-stack web application for creating and managing digital tourist ID cards with secure authentication and email notifications.

## 🌟 Features

- **User Authentication**: Secure signup/login with bcrypt password hashing
- **Email Notifications**: Welcome and login confirmation emails via Gmail
- **Profile Management**: Complete travel profile with age and trip details
- **Digital ID Card**: Beautiful, interactive digital tourist ID card display
- **Modern UI**: Responsive design with Tailwind CSS and glassmorphism effects
- **Security**: JWT tokens for authentication and input validation

## 🚀 Quick Start

### Prerequisites

1. **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
2. **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
3. **Gmail Account** with App Password for email functionality

### Installation

1. **Clone or download the project** to your local machine

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   
   Edit the `.env` file in the root directory with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/sanloc
   JWT_SECRET=your_super_secret_jwt_key_here_change_this
   EMAIL_USER=your-gmail@gmail.com
   EMAIL_PASS=your-app-password-here
   EMAIL_FROM=San#Loc <your-gmail@gmail.com>
   ```

### Gmail App Password Setup

To enable email functionality:

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate an App Password:**
   - Go to Google Account settings
   - Security → App passwords
   - Generate a new app password for "San#Loc"
   - Use this password in the `EMAIL_PASS` field

### MongoDB Setup

**Option 1: Local MongoDB**
1. Install MongoDB Community Edition
2. Start MongoDB service
3. The app will connect to `mongodb://localhost:27017/sanloc`

**Option 2: MongoDB Atlas (Cloud)**
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in `.env` file

### Running the Application

1. **Start the server:**
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

2. **Access the application:**
   - Open your browser and go to: `http://localhost:5000`
   - You'll see the login page

## 📱 User Flow

1. **Sign Up**: Create a new account with name, email, and password
   - Receive welcome email
   - Automatically logged in

2. **Complete Profile**: Add age and travel details (From → To)
   - Required to create Digital ID

3. **View Digital ID**: Beautiful digital tourist ID card with:
   - Personal information
   - Trip details
   - QR code placeholder
   - Unique ID number

4. **Login**: Existing users can log in
   - Receive login confirmation email
   - Redirect to home or profile based on completion status

## 🛠️ Project Structure

```
san-loc-app/
├── server/                  # Backend files
│   ├── index.js            # Main server file
│   ├── models/
│   │   └── User.js         # User model with bcrypt
│   ├── routes/
│   │   ├── auth.js         # Authentication routes
│   │   └── profile.js      # Profile management routes
│   └── services/
│       └── emailService.js # Email sending service
├── js/                     # Frontend JavaScript
│   ├── api.js              # API utilities and auth functions
│   ├── login.js            # Login page functionality
│   ├── signup.js           # Signup page functionality
│   ├── profile.js          # Profile completion page
│   └── home.js             # Home page with Digital ID
├── login.html              # Login page
├── signup.html             # Signup page
├── profile.html            # Profile completion page
├── home.html               # Home page with Digital ID card
├── package.json            # Dependencies and scripts
└── .env                    # Environment variables
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user info

### Profile
- `POST /api/profile/update` - Update user profile with travel details
- `GET /api/profile/me` - Get user profile information

## 🎨 Technologies Used

### Frontend
- **HTML5** with semantic markup
- **Tailwind CSS** for styling and responsive design
- **Vanilla JavaScript** for interactivity
- **Glassmorphism design** with backdrop filters

### Backend
- **Node.js** with Express.js framework
- **MongoDB** with Mongoose ODM
- **bcryptjs** for password hashing
- **jsonwebtoken** for authentication
- **nodemailer** for email functionality
- **express-validator** for input validation

## 📧 Email Features

The application sends beautiful HTML emails for:

1. **Welcome Email**: Sent after successful signup
2. **Login Confirmation**: Sent after each successful login

Both emails feature:
- Responsive HTML design
- San#Loc branding
- User personalization
- Security information

## 🔒 Security Features

- **Password Hashing**: Using bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Input Validation**: Server-side validation with express-validator
- **Environment Variables**: Sensitive data stored securely
- **CORS**: Cross-origin resource sharing configured

## 🚨 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running locally
   - Check MongoDB URI in `.env`
   - For Atlas: Whitelist your IP address

2. **Email Not Sending**
   - Verify Gmail credentials in `.env`
   - Ensure App Password is used (not regular password)
   - Check 2FA is enabled on Gmail

3. **Port Already in Use**
   - Change PORT in `.env` file
   - Kill existing processes on port 5000

4. **CORS Errors**
   - Ensure frontend is accessing the correct backend URL
   - Check API_BASE_URL in `js/api.js`

### Development Tips

- Use `npm run dev` for development with nodemon
- Check browser console for frontend errors
- Check server terminal for backend errors
- Use MongoDB Compass to view database contents

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Verify all environment variables are set correctly
3. Ensure all prerequisites are installed
4. Check the console for error messages

## 🎯 Next Steps

Potential enhancements:
- Real QR code generation
- Trip history tracking
- Advanced user profiles
- Mobile app integration
- Social sharing features

---

**Enjoy using San#Loc! 🌟**