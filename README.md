# Team Leave Calendar - Swinburne University

A comprehensive web-based leave management system designed for Swinburne University staff members (10-30 users) to submit, view, and manage leave requests with AWS Redshift integration.

## 🚀 Features

- **Self-service Registration**: Restricted to @swin.edu.au email domain
- **Leave Management**: Submit, edit, and delete Annual/Sick leave requests
- **Multiple Calendar Views**: Month, Week, and List views for team visibility
- **Personal Dashboard**: Leave statistics and recent activity
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Swinburne Branding**: Aligned with university brand guidelines
- **Accessibility**: WCAG 2.1 Level AA compliant

## 🛠 Technology Stack

- **Frontend**: React.js 18 with modern hooks and context
- **Backend**: Node.js with Express.js REST API
- **Database**: AWS Redshift with Redshift Data API
- **Authentication**: JWT-based secure authentication
- **Styling**: CSS3 with CSS Variables and responsive design
- **Cloud**: AWS hosting infrastructure

## 📁 Project Structure

```
Team Leave DNAI/
├── frontend/                 # React.js frontend application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Auth/        # Login/Register components
│   │   │   ├── Calendar/    # Calendar views (Month/Week/List)
│   │   │   ├── Dashboard/   # Dashboard and statistics
│   │   │   ├── Layout/      # Header/Footer components
│   │   │   ├── Leave/       # Leave form and management
│   │   │   └── UI/          # Reusable UI components
│   │   ├── contexts/        # React contexts (Auth)
│   │   └── index.js         # Application entry point
│   └── package.json         # Frontend dependencies
├── backend/                 # Node.js backend API
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Authentication & error handling
│   │   ├── models/          # Redshift Data API service
│   │   ├── routes/          # API route definitions
│   │   └── utils/           # Utilities and validation
│   ├── server.js            # Server entry point
│   └── package.json         # Backend dependencies
├── CLAUDE.md               # Claude Code guidance
└── README.md               # This file
```

## 🔧 Installation & Setup

### Prerequisites

- Node.js 16+
- npm or yarn
- AWS Account with Redshift cluster access
- AWS IAM credentials with Redshift Data API permissions
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd "Team Leave DNAI"
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

Configure your `.env` file:

```env
NODE_ENV=development
PORT=3001

# AWS Redshift Configuration
AWS_REGION=ap-southeast-2
AWS_ACCESS_KEY_ID=your_access_key_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here

# Redshift Cluster Details
REDSHIFT_CLUSTER_IDENTIFIER=your-redshift-cluster-name
REDSHIFT_DATABASE=your_database_name
REDSHIFT_DB_USER=your_redshift_user

# JWT Configuration
JWT_SECRET=your_very_long_and_secure_jwt_secret_here
JWT_EXPIRY=7d

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Email Domain Restriction
ALLOWED_EMAIL_DOMAIN=swin.edu.au
```

### 3. AWS Redshift Setup

Create and configure your Redshift cluster:

#### Redshift Cluster
1. **Create Cluster**: Log into AWS Console → Amazon Redshift → Create cluster
2. **Cluster Configuration**:
   - Cluster identifier: Your choice (e.g., `team-leave-cluster`)
   - Node type: dc2.large or ra3.xlplus (depending on your needs)
   - Number of nodes: 1 (for development) or 2+ (for production)
3. **Database Configuration**:
   - Database name: Your choice (e.g., `teamleavedb`)
   - Database port: 5439 (default)
4. **IAM Authentication**: Enable IAM database authentication for Redshift Data API

#### Database Schema
Run the SQL schema file to create tables:
```bash
# Connect to your Redshift cluster and execute:
psql -h your-cluster-endpoint -U your-user -d your-database -f redshift_schema.sql
# Or use the Redshift Query Editor in AWS Console
```

#### IAM Permissions
Your AWS IAM user/role needs these permissions:
- `redshift-data:ExecuteStatement`
- `redshift-data:DescribeStatement`
- `redshift-data:GetStatementResult`
- `redshift:GetClusterCredentials` (if using IAM authentication)

### 4. Frontend Setup

```bash
cd ../frontend
npm install
```

### 5. Start the Application

Start the backend server:
```bash
cd backend
npm run dev
```

Start the frontend development server:
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## 🎯 Usage

### User Registration
1. Navigate to the registration page
2. Enter your Swinburne email (@swin.edu.au)
3. Create a secure password (8+ characters with uppercase, lowercase, and number)
4. Provide your first name
5. Account is created and you're automatically logged in

### Applying for Leave
1. Click "Apply for Leave" from dashboard or navigation
2. Select leave type (Annual Leave or Sick Leave)
3. Choose start and end dates
4. Specify duration (supports 0.5 day increments)
5. Optionally add a reason
6. Submit request (automatically approved)

### Viewing Team Calendar
- **Month View**: Grid layout showing all team leave by date
- **Week View**: Timeline format showing team member availability
- **List View**: Sortable table with search and filter options

### Dashboard Features
- Personal leave statistics for current year
- Recent leave activity
- Quick action buttons
- Leave guidelines and support links

## 🔒 Security Features

- Email domain restriction (@swin.edu.au only)
- Password encryption with bcrypt (12 rounds)
- JWT token-based authentication
- Input validation and sanitization
- HTTPS enforcement in production
- SQL injection and XSS protection

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: 1920px - 1024px
- **Tablet**: 1024px - 768px
- **Mobile**: 768px - 320px

## ♿ Accessibility

- WCAG 2.1 Level AA compliance
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode support
- Semantic HTML structure
- ARIA labels and roles

## 🎨 Design System

### Colors
- **Primary**: #CE0E2D (Swinburne Red)
- **Secondary**: #4C4C4C (Dark Grey)
- **Background**: #F5F5F5 (Light Grey)

### Typography
- **Headers**: Gibson/Arial
- **Body**: Open Sans/System fonts

## 🐛 Error Handling

### Common Error Messages
- **Authentication**: "Email not found, please register first"
- **Date Conflicts**: "You already have a submitted leave for this date"
- **Permissions**: "You can only edit your own records"
- **Email Domain**: "Please use your Swinburne email"

## 🧪 Testing

Run backend tests:
```bash
cd backend
npm test
```

Run frontend tests:
```bash
cd frontend
npm test
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/verify` - Verify JWT token

### Leave Management
- `GET /api/leaves` - Get all team leaves
- `GET /api/leaves/user/:userId` - Get user's leaves
- `POST /api/leaves` - Create leave request
- `PUT /api/leaves/:leaveId` - Update leave request
- `DELETE /api/leaves/:leaveId` - Delete leave request
- `GET /api/leaves/stats` - Get leave statistics

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## 🚀 Deployment

### Deploy to AWS Elastic Beanstalk

Deploy both frontend and backend together on **one service** with **one URL** - just like Azure Web App!

🚀 **Start Here**: [START_HERE.md](./START_HERE.md) ⭐

📘 **Detailed Step-by-Step Guide**: [DEPLOY_TO_AWS.md](./DEPLOY_TO_AWS.md)

📋 **Quick Reference**: [DEPLOYMENT_QUICK_REFERENCE.md](./DEPLOYMENT_QUICK_REFERENCE.md)

**What you'll get:**
- ✅ Frontend + Backend on one URL
- ✅ 100% UI-based deployment (AWS Console only)
- ✅ Auto-scaling and load balancing
- ✅ Free tier eligible (first 12 months)

**Quick Overview:**
1. Create ZIP of `backend` + `frontend` folders (5 min)
2. Upload to AWS Elastic Beanstalk via web console (10 min)
3. Add environment variables via UI (5 min)
4. Test your application (5 min)

⏱️ **Total Time**: 25-30 minutes  
💰 **Cost**: $0-15/month (free tier) + Redshift (~$180/month or $30-50 Serverless)

### Manual Deployment (Alternative)

If deploying to your own server:

```bash
# Build frontend
cd frontend
npm run build

# Start production backend
cd ../backend
NODE_ENV=production PORT=8080 npm start
```

See [ENVIRONMENT_VARIABLES.md](./ENVIRONMENT_VARIABLES.md) for required environment variables.

## 📝 Development Commands

### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run lint` - Lint code
- `npm run format` - Format code

### Backend
- `npm run dev` - Start with nodemon
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run lint` - Lint code

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Ensure all tests pass
6. Submit a pull request

## 📞 Support

For support and questions:
- Email: support@swin.edu.au
- Internal Documentation: See CLAUDE.md for development guidance

## 📄 License

© 2024 Swinburne University. All rights reserved.

---

**Built with ❤️ for Swinburne University staff**