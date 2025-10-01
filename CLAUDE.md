# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the Team Leave Calendar system for Swinburne University - a web-based leave management system designed for 10-30 staff members. The system is fully implemented with AWS Redshift as the database backend.

## Architecture Overview

The system follows a modern full-stack architecture:

- **Frontend**: React.js with Swinburne University branding
- **Backend**: Node.js + Express REST API
- **Database**: AWS Redshift with Redshift Data API for asynchronous SQL execution
- **Authentication**: JWT-based with @swin.edu.au email domain restriction
- **Hosting**: AWS cloud infrastructure

## Key Technical Requirements

### Database Schema (Redshift)
- **Users Table**: email (PK), password (hashed), first_name, team, role, timestamps
- **Leaves Table**: leave_id (PK), user_id (FK), leave_type, start_date, end_date, duration, reason, status, timestamps

### API Endpoints Structure
- Authentication: `/api/auth/register`, `/api/auth/login`
- Leave Management: `/api/leaves` (GET/POST), `/api/leaves/:id` (PUT/DELETE)
- Dashboard: `/api/dashboard/stats`

### Core Business Logic
- **Email Validation**: Must be @swin.edu.au domain
- **Date Conflict Prevention**: No duplicate leave dates per user
- **Leave Types**: Annual Leave, Sick Leave (0.5 day support)
- **Permissions**: Users can only edit/delete their own records

## Design System

### Swinburne University Branding
- **Primary Color**: #CE0E2D (Swinburne Red)
- **Secondary Color**: #4C4C4C (Dark Grey)
- **Background**: #F5F5F5 (Light Grey)
- **Typography**: Gibson/Arial for headers, Open Sans for body
- **Responsive Breakpoints**: Desktop (1920-1024px), Tablet (1024-768px), Mobile (768-320px)

### Component Requirements
- Three calendar views: Month (grid), Week (timeline), List (table)
- Dashboard with yearly statistics and recent activity
- Leave submission form with real-time validation
- User authentication flows (register/login)

## Development Guidelines

### Security Requirements
- Password encryption using bcrypt
- HTTPS-only data transmission
- Input sanitization for XSS/injection prevention
- JWT secure storage and validation

### Performance Targets
- Page load time: < 3 seconds
- API response time: < 5 seconds
- Support 30 concurrent users
- Database optimization for read-heavy operations

### Accessibility Standards
- WCAG 2.1 Level AA compliance
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode support

## Error Handling Patterns

### Authentication Errors
- Invalid email: "Email not found, please register first"
- Wrong password: "Incorrect password"
- Unauthorized access: "Please login to continue"

### Business Logic Errors
- Date conflicts: "You already have a submitted leave for this date"
- Permission denied: "You can only edit your own records"
- Invalid email domain: "Please use your Swinburne email"

## Environment Configuration

Required environment variables:
- AWS credentials and region (ap-southeast-2)
- Redshift cluster identifier, database name, and DB user
- JWT secret and expiry settings
- Frontend/backend URL configuration
- Email domain restriction (swin.edu.au)

## Browser Support

- Chrome, Safari, Firefox, Edge (latest 2 versions)
- Internet Explorer 11 (basic support)
- Mobile browsers: iOS Safari, Android Chrome