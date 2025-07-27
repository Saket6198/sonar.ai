# Sonar.AI - Authentication Setup

A Next.js application with NextAuth.js authentication and MongoDB integration.

## 🚀 Features

- **NextAuth.js v5**: Latest authentication library with modern security practices
- **MongoDB Integration**: User data storage with MongoDB Atlas or local MongoDB
- **Credential Authentication**: Email/password login with bcrypt password hashing
- **Protected Routes**: Middleware-based route protection
- **Responsive UI**: Modern UI with Tailwind CSS and shadcn/ui components
- **TypeScript**: Full type safety throughout the application

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- pnpm (or npm/yarn)
- MongoDB (local installation or MongoDB Atlas account)

## 🛠️ Installation & Setup

### 1. Clone and Install Dependencies

```bash
cd "d:\Sonar - Major Project\sonar.ai"
pnpm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/sonar-ai
# For MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sonar-ai

# NextAuth Configuration
NEXTAUTH_SECRET=your-super-secret-key-here-min-32-characters
NEXTAUTH_URL=http://localhost:3000
```

**Important**: 
- Replace `your-super-secret-key-here-min-32-characters` with a secure random string
- You can generate one using: `openssl rand -base64 32`

### 3. MongoDB Setup

#### Option A: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/sonar-ai`

#### Option B: MongoDB Atlas (Cloud)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get connection string and update `MONGODB_URI`
4. Whitelist your IP address

### 4. Run the Application

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

## 🧪 Testing the Authentication

### 1. Create a Test User
1. Navigate to `http://localhost:3000`
2. Click "Create Account"
3. Fill in the signup form
4. User will be created and redirected to login

### 2. Login
1. Use your created credentials
2. Successful login redirects to `/dashboard`

### 3. Test Protected Routes
- Try accessing `/dashboard` without logging in → redirected to `/login`
- Try accessing `/login` when logged in → redirected to `/dashboard`

## 📁 Project Structure

```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx          # Login page
│   │   └── signup/page.tsx         # Signup page
│   ├── api/auth/
│   │   ├── [...nextauth]/route.ts  # NextAuth API routes
│   │   └── register/route.ts       # User registration API
│   ├── dashboard/page.tsx          # Protected dashboard
│   ├── layout.tsx                  # Root layout with AuthProvider
│   └── page.tsx                    # Home page
├── components/
│   ├── auth-provider.tsx           # NextAuth SessionProvider wrapper
│   ├── login-form.tsx              # Login form component
│   ├── signup-form.tsx             # Signup form component
│   └── ui/                         # shadcn/ui components
├── hooks/
│   └── use-auth.ts                 # Auth hook for client components
├── lib/
│   ├── auth.ts                     # NextAuth configuration
│   ├── mongodb.ts                  # MongoDB connection utility
│   └── utils.ts                    # Utility functions
├── types/
│   └── next-auth.d.ts              # NextAuth type definitions
└── middleware.ts                   # Route protection middleware
```

## 🔐 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **Session Management**: JWT-based sessions
- **Route Protection**: Middleware-based authentication checks
- **CSRF Protection**: Built-in NextAuth.js CSRF protection
- **Secure Cookies**: httpOnly and secure cookie settings

## 🎨 UI Components

The application uses:
- **Tailwind CSS**: For styling
- **shadcn/ui**: High-quality React components
- **Radix UI**: Accessible component primitives
- **Responsive Design**: Mobile-first approach

## 🚀 Deployment

### Environment Variables for Production
```env
MONGODB_URI=your-production-mongodb-uri
NEXTAUTH_SECRET=your-production-secret-key
NEXTAUTH_URL=https://yourdomain.com
```

### Deploy to Vercel
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

## 🛡️ API Endpoints

- `GET/POST /api/auth/*` - NextAuth.js authentication endpoints
- `POST /api/auth/register` - User registration endpoint

## 🔧 Customization

### Adding New Authentication Providers
Edit `src/lib/auth.ts` to add providers like Google, GitHub, etc.

### Database Schema
Users are stored with:
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (default: "user"),
  createdAt: Date,
  updatedAt: Date
}
```

### Custom User Roles
Update the user model and middleware to handle different user roles and permissions.

## 📝 Notes

- NextAuth.js v5 is in beta but stable for production use
- MongoDB collections are created automatically
- Session strategy is set to JWT for better scalability
- Middleware protects routes based on authentication status

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Issues**
   - Check if MongoDB is running
   - Verify connection string format
   - Check network connectivity for Atlas

2. **Environment Variables**
   - Ensure `.env.local` is in root directory
   - Restart development server after changes

3. **NextAuth Errors**
   - Verify `NEXTAUTH_SECRET` is set
   - Check `NEXTAUTH_URL` matches your domain

## 📚 Learn More

- [NextAuth.js Documentation](https://next-auth.js.org/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
