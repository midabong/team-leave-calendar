# Team Leave Calendar - Requirements Document

## 1. Executive Summary

### 1.1 Project Overview
A web-based team leave management system designed for Swinburne University staff members (10-30 users) to submit, view, and manage leave requests with AWS Redshift integration.

### 1.2 Key Features
- Self-service user registration and authentication
- Leave submission and management (Annual/Sick Leave)
- Team calendar visualization (Month/Week/List views)
- Personal dashboard with leave statistics
- Responsive design aligned with Swinburne University branding

## 2. Stakeholders & Users

### 2.1 User Roles

| Role | Description | Permissions |
|------|-------------|------------|
| **Team Member** | Regular staff member | • Submit own leave requests<br>• View team calendar<br>• Edit/delete own records<br>• View personal statistics |
| **Administrator** | System administrator | • All team member permissions<br>• Add new users manually<br>• View system statistics |

### 2.2 User Scenarios
- **Scenario 1**: Staff member logs in and submits annual leave for next week
- **Scenario 2**: Team member checks calendar to see colleague availability
- **Scenario 3**: Employee reviews personal leave balance on dashboard
- **Scenario 4**: Staff modifies or cancels existing leave request

### 2.3 Usage Metrics
- Expected daily logins: ~50
- Weekly leave submissions: ~10
- Concurrent users: Up to 30

## 3. Functional Requirements

### 3.1 User Authentication

#### 3.1.1 Registration
- **Email Domain**: Restricted to @swin.edu.au
- **Required Fields**: 
  - Email address
  - Password (minimum 8 characters)
  - First Name
- **Process**: Direct account creation (no email verification)
- **Post-Registration**: Auto-login to dashboard

#### 3.1.2 Login
- **Method**: Email + Password
- **Session Management**: Persistent session (no timeout)
- **Failed Login**: Show error message, no attempt limit

### 3.2 Leave Management

#### 3.2.1 Leave Submission
- **Leave Types**: 
  - Annual Leave
  - Sick Leave
- **Duration Options**: 
  - Full day(s)
  - Half day (0.5 day)
- **Required Fields**:
  - Leave type (dropdown)
  - Start date (date picker)
  - End date (date picker)
- **Optional Fields**:
  - Reason (text field)
- **Validation**:
  - No duplicate dates for same user
  - Date conflict checking

#### 3.2.2 Leave Modification
- **Edit**: Only own records
- **Delete**: Own records with confirmation dialog
- **View**: All team members' leave records

### 3.3 Dashboard Features

| Component | Description |
|-----------|-------------|
| **Leave Statistics** | • Annual leave used (current year)<br>• Sick leave used (current year) |
| **Recent Activity** | All personal leave records for current year |
| **Quick Actions** | "Apply for Leave" button |
| **Navigation** | Links to calendar views and settings |

### 3.4 Calendar Views

#### 3.4.1 Month View
- Grid layout showing full month
- Display all team members' leave on each date
- Click date to view details or apply leave

#### 3.4.2 Week View
- Timeline format showing 7 days
- Hourly breakdown not required
- Show all team members' leave

#### 3.4.3 List View
- Tabular format with columns:
  - Employee Name
  - Start Date
  - End Date
  - Leave Type
  - Duration (days)
  - Reason

### 3.5 UI/UX Requirements

#### 3.5.1 Design System
- **Style Guide**: Follow Swinburne University brand guidelines
- **Colors**: 
  - Primary: Swinburne Red (#CE0E2D)
  - Secondary: Dark Grey (#4C4C4C)
  - Accent: Light Grey (#F5F5F5)
- **Typography**: 
  - Headers: Gibson (Swinburne brand font) or fallback to Arial
  - Body: Open Sans or system fonts
- **Components**: Clean, modern design with clear hierarchy

#### 3.5.2 Responsive Design
- **Desktop**: 1920px - 1024px
- **Tablet**: 1024px - 768px
- **Mobile**: 768px - 320px

#### 3.5.3 Accessibility
- WCAG 2.1 Level AA compliance
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode support

## 4. Technical Requirements

### 4.1 Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | React.js | UI framework |
| **Styling** | CSS/SCSS | Swinburne-aligned styling |
| **Backend** | Node.js + Express | API server |
| **Database** | AWS Redshift | Data warehouse & persistence |
| **Authentication** | JWT | Secure authentication |
| **Hosting** | AWS | Cloud infrastructure |

### 4.2 Database Schema

#### Users Table
```json
{
  "email": "string (PK)",
  "password": "string (hashed)",
  "firstName": "string",
  "role": "string",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

#### Leaves Table
```json
{
  "userId": "string (PK)",
  "leaveId": "string (SK)",
  "startDate": "date",
  "endDate": "date",
  "leaveType": "string",
  "duration": "number",
  "reason": "string",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### 4.3 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/login` | User login |
| GET | `/api/leaves` | Get all leaves |
| GET | `/api/leaves/user/:userId` | Get user's leaves |
| POST | `/api/leaves` | Create leave request |
| PUT | `/api/leaves/:leaveId` | Update leave request |
| DELETE | `/api/leaves/:leaveId` | Delete leave request |
| GET | `/api/dashboard/stats` | Get user statistics |

## 5. System Workflows

### 5.1 Registration Flow
```
1. User navigates to registration page
2. Enters email (@swin.edu.au), password, first name
3. System validates input format
4. Creates account in DynamoDB
5. Auto-login and redirect to dashboard
```

### 5.2 Leave Application Flow
```
1. User clicks "Apply for Leave" (from dashboard/calendar/menu)
2. Selects leave type (Annual/Sick)
3. Chooses date range (supports 0.5 day)
4. Optionally enters reason
5. System checks for date conflicts
   - If conflict: Shows error "You already have a submitted leave for this date"
   - If no conflict: Saves to DynamoDB
6. Redirects to personal dashboard with success message
```

### 5.3 Leave Modification Flow
```
1. User clicks on leave entry in calendar/list
2. System shows leave details popup
3. If own record: Shows Edit/Delete buttons
4. Edit: Opens form with pre-filled data
5. Delete: Shows confirmation dialog
   - Confirm: Removes record and refreshes view
   - Cancel: Closes dialog
```

## 6. Error Handling

### 6.1 Authentication Errors

| Error | Message | Action |
|-------|---------|--------|
| Invalid email | "Email not found, please register first" | Stay on login page |
| Wrong password | "Incorrect password" | Clear password field |
| Unauthorized access | "Please login to continue" | Redirect to login |

### 6.2 System Errors

| Error | Message | Action |
|-------|---------|--------|
| Database connection | "DynamoDB connection failed" | Show error, retry option |
| Date conflict | "You already have a submitted leave for this date" | Highlight conflicting dates |
| Permission denied | "You can only edit your own records" | Close edit option |
| Network error | "Connection lost" | Show offline indicator |

### 6.3 Validation Errors

| Field | Validation | Error Message |
|-------|------------|---------------|
| Email | Not @swin.edu.au | "Please use your Swinburne email" |
| Password | < 8 characters | "Password must be at least 8 characters" |
| Date range | End < Start | "End date must be after start date" |
| Required field | Empty | "[Field] is required" |

## 7. Non-Functional Requirements

### 7.1 Performance
- Page load time: < 3 seconds
- API response time: < 5 seconds
- Concurrent users: Support 30 simultaneous users
- Database queries: Optimized for read-heavy operations

### 7.2 Security
- Password encryption: bcrypt hashing
- Data transmission: HTTPS only
- Authentication: JWT with secure storage
- Input sanitization: Prevent SQL injection and XSS

### 7.3 Browser Compatibility
- Chrome (latest 2 versions)
- Safari (latest 2 versions)
- Firefox (latest 2 versions)
- Edge (latest 2 versions)
- Internet Explorer 11 (basic support)
- Mobile browsers: iOS Safari, Android Chrome

### 7.4 Reliability
- Uptime: 99.5% availability
- Data backup: Daily DynamoDB backups
- Error logging: Centralized error tracking
- Disaster recovery: RTO < 4 hours

## 8. Acceptance Criteria

### 8.1 Functional Testing

- [ ] User can register with @swin.edu.au email
- [ ] User can login and maintain session
- [ ] User can submit leave request (full/half day)
- [ ] System prevents date conflicts
- [ ] Dashboard displays correct statistics
- [ ] Calendar shows all three view modes
- [ ] User can edit/delete own records only
- [ ] Delete confirmation dialog works
- [ ] Mobile responsive design functions

### 8.2 Performance Testing

- [ ] Page loads within 3 seconds
- [ ] Database queries complete within 5 seconds
- [ ] System handles 30 concurrent users
- [ ] No memory leaks during extended use

### 8.3 UI/UX Testing

- [ ] Interface matches Swinburne brand guidelines
- [ ] All text is in English
- [ ] Forms have real-time validation
- [ ] Error messages are clear and actionable
- [ ] Navigation is intuitive
- [ ] Responsive design works on all screen sizes

## 9. AI Development Prompts

### 9.1 System Architecture Prompt
```
Create a Team Leave Calendar system with:

Architecture Requirements:
- Frontend: React.js with Swinburne University branding
  * Primary color: #CE0E2D (Swinburne Red)
  * Clean, modern academic interface
  * Responsive design (mobile-first)
  
- Backend: Node.js/Express RESTful API
- Database: AWS DynamoDB with optimized queries
- Auth: JWT-based authentication
- Domain: @swin.edu.au email restriction

Core Functionality:
1. User registration/login (First Name + Email + Password)
2. Leave submission (Annual/Sick, 0.5 day support)
3. Calendar views (Month/Week/List)
4. Personal dashboard with yearly statistics
5. Edit/delete own records only

Please implement [specific component/feature]
```

### 9.2 Frontend Component Prompt
```
Build a React component for Team Leave Calendar matching Swinburne University's design:

Visual Requirements:
- Colors: Primary #CE0E2D, Secondary #4C4C4C, Background #F5F5F5
- Font: Gibson/Arial for headers, Open Sans for body
- Clean academic interface with clear hierarchy
- Fully responsive (Desktop/Tablet/Mobile)

Component: [Calendar View/Dashboard/Leave Form]
Features:
- Real-time validation
- Loading states
- Error handling
- Accessibility (WCAG 2.1 AA)

Include proper PropTypes and component documentation.
```

### 9.3 Redshift Integration Prompt
```
Implement AWS Redshift Data API operations for Leave Management:

Tables:
1. Users: email (PK), password, first_name, team, role
2. Leaves: leave_id (PK), user_id (FK), dates, type, duration

Required Operations:
- Asynchronous query execution with Redshift Data API
- Check date conflicts before insertion
- Query leaves by user/date range
- Calculate yearly statistics
- Efficient JOIN operations for analytics

Optimize for:
- Analytical queries
- Quick conflict detection
- Efficient yearly aggregations
- Team-based statistics
```

### 9.4 API Development Prompt
```
Create Express.js REST API for Team Leave Calendar:

Endpoints needed:
- POST /api/auth/register (validate @swin.edu.au)
- POST /api/auth/login (JWT generation)
- GET /api/leaves (with date range filters)
- POST /api/leaves (conflict checking)
- PUT /api/leaves/:id (ownership validation)
- DELETE /api/leaves/:id (with soft delete)

Include:
- JWT middleware for protected routes
- Request validation (express-validator)
- Error handling middleware
- DynamoDB integration
- Response formatting
```

### 9.5 Calendar Component Prompt
```
Build a React Calendar component with three view modes:

Month View:
- CSS Grid layout
- Show all team leaves per day
- Highlight today's date
- Click to add leave

Week View:
- 7-day horizontal layout
- Team member rows
- Color-coded leave types

List View:
- Sortable data table
- Pagination (10 items/page)
- Search/filter functionality

Style with Swinburne colors (#CE0E2D primary)
Make fully responsive with mobile touch support
```

## 10. Appendices

### Appendix A: Swinburne Brand Guidelines Reference
- Official colors: https://www.swinburne.edu.au/brand/
- Typography guidelines
- Logo usage and spacing
- Accessibility standards

### Appendix B: Sample UI Mockup Structure
```
Header (Swinburne Red #CE0E2D)
├── Logo (Left)
├── Navigation (Center)
│   ├── Dashboard
│   ├── Calendar
│   └── Apply Leave
└── User Menu (Right)
    ├── Profile
    └── Logout

Main Content Area
├── Sidebar (Desktop only)
│   ├── Quick Stats
│   ├── Apply Leave Button
│   └── Calendar Mini View
└── Content Area
    └── [Dynamic Content Based on Route]

Footer
├── Copyright © 2024 Swinburne University
├── Privacy Policy
└── Support: support@swin.edu.au
```

### Appendix C: Test Data Requirements
```json
{
  "testUsers": [
    {
      "email": "john.smith@swin.edu.au",
      "firstName": "John",
      "role": "admin"
    },
    {
      "email": "jane.doe@swin.edu.au", 
      "firstName": "Jane",
      "role": "member"
    }
  ],
  "testLeaves": [
    {
      "userId": "john.smith@swin.edu.au",
      "leaveType": "Annual Leave",
      "startDate": "2024-10-14",
      "endDate": "2024-10-18",
      "duration": 5
    }
  ]
}
```

### Appendix D: Environment Configuration
```env
# .env.example
NODE_ENV=development
PORT=3001
AWS_REGION=ap-southeast-2
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
REDSHIFT_CLUSTER_IDENTIFIER=your-cluster-name
REDSHIFT_DATABASE=your_database_name
REDSHIFT_DB_USER=your_redshift_user
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRY=7d
FRONTEND_URL=http://localhost:3000
ALLOWED_EMAIL_DOMAIN=swin.edu.au
```

### Appendix E: Deployment Checklist

#### Pre-Deployment
- [ ] Code review completed
- [ ] Unit tests pass (>80% coverage)
- [ ] Integration tests pass
- [ ] Security audit completed
- [ ] Performance testing completed
- [ ] UAT sign-off received

#### Deployment Steps
- [ ] Backup existing data
- [ ] Deploy to staging environment
- [ ] Run smoke tests
- [ ] Deploy to production
- [ ] Verify production deployment
- [ ] Monitor for 24 hours

#### Post-Deployment
- [ ] Update documentation
- [ ] Notify stakeholders
- [ ] Schedule training sessions
- [ ] Set up monitoring alerts

---

**Document Version**: 1.0  
**Last Updated**: September 2024  
**Status**: Ready for Development  
**Owner**: Swinburne Development Team  
**Contact**: teamleave@swin.edu.au

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | Sept 2024 | Team Lead | Initial document creation |
| | | | |

## Approval Sign-offs

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Project Sponsor | | | |
| Technical Lead | | | |
| BA Lead | | | |
| QA Lead | | | |