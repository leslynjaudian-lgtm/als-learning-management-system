# ALS Learning Management System

A comprehensive Learning Management System designed for the Alternative Learning System (ALS) with user-centered design principles, prioritizing simplicity and accessibility for all users.

## Visual Identity

✨ **Official ALS Logo Integration**: The system now features the official Alternative Learning System seal on all primary pages (login, dashboards, and attendance signing), strengthening brand consistency and professional appearance.

## Features

### Multi-Role Access System

The system supports four distinct user roles, each with tailored functionality:

#### 1. **Coordinator** (Full System Access)
- Dashboard with system-wide overview
- Class management (create, assign, monitor)
- Learner management and enrollment
- Teacher and volunteer management
- Report review and management
- Assessment & Evaluation (A&E) tracking
- Barangay-grouped class organization

#### 2. **Teacher** (Class-Focused Access)
- Personal dashboard with assigned classes
- Class and learner management
- Module upload and distribution
- Attendance tracking
- Progress monitoring
- Report submission
- A&E assessment management

#### 3. **Volunteer** (Support Role Access)
- Dashboard with assigned classes
- View class information
- Support learners in assigned classes
- Submit activity reports

#### 4. **Learner** (Learning Portal Access)
- Personal learning portal (no password required!)
- View overall progress and statistics
- Access learning modules
- Track module completion
- View A&E qualification status
- Monitor enrollment status

### Learner-Friendly Login System

**NEW:** Learners can now sign in using **only their full name** - no password required!

- Toggle between "Staff Login" and "Learner Login"
- Learners simply type their registered name
- System validates against enrolled learners
- Automatic enrollment status verification
- Simplified access for computer-illiterate users

### Additional Features

- **Attendance Signing**: Separate public page for learners to sign attendance by selecting their class and clicking/typing their name
- **Module Management**: Upload and track learning modules (PDF, images, activities)
- **Progress Tracking**: Visual progress bars and completion percentages
- **Report Management**: Submit and review activity reports
- **A&E Assessment**: Track Assessment & Evaluation qualification and completion
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Clean Government-Style UI**: Neutral colors, large readable fonts, accessible design

## Login Credentials

### Staff Login (Username + Password)

**Coordinator:**
- Username: `coordinator`
- Password: `any`

**Teacher:**
- Username: `teacher1`
- Password: `any`

**Volunteer:**
- Username: `volunteer1`
- Password: `any`

### Learner Login (Name Only - No Password!)

Click the "Learner Login" tab and enter any of these names:

**Enrolled Learners:**
- Pedro Martinez (Poblacion)
- Sofia Garcia (Poblacion)
- Miguel Torres (Maputi)
- Isabella Santos (Maputi)
- Carlos Mendoza (Mapulog)
- Diego Fernandez (San Jose)
- Valentina Cruz (San Jose)
- Mateo Gonzales (Santa Cruz)
- Camila Lopez (Santa Cruz)

**Pending Enrollment (Cannot Login Yet):**
- Luna Ramirez (Mapulog)
- Gabriel Rivera (Poblacion)
- Emma Morales (Maputi)

## Special Pages

### Attendance Signing Page
Route: `/attendance-signing`

A public page designed for quick attendance signing:
1. Learners select their class from a dropdown
2. Click their name from a list OR type it manually
3. Sign attendance with one click
4. No login required
5. Perfect for computer-illiterate learners

## Design System

### Color Palette
- **Primary (Blue)**: `#2563eb` - Main actions, staff sections
- **Accent (Green)**: `#10b981` - Success states, learner sections
- **Secondary**: `#f1f5f9` - Backgrounds
- **Muted**: `#64748b` - Secondary text
- **Destructive (Red)**: `#ef4444` - Warnings, errors
- **Sidebar**: `#1e293b` - Dark slate for navigation

### Typography
- Base font size: 16px
- Large, readable fonts throughout
- Clear hierarchy with headings
- Accessible contrast ratios

### Components
- **DataTable**: Reusable table component with sorting and filtering
- **Modal**: Consistent modal dialogs
- **StatusBadge**: Color-coded status indicators
- **ProgressBar**: Visual progress tracking (supports sm, md, lg sizes)
- **DashboardCard**: Consistent card layout for statistics
- **Sidebar**: Role-based navigation

## File Structure

```
/
├── App.tsx                         # Main application and routing
├── components/                     # Reusable components
│   ├── DashboardCard.tsx
│   ├── DataTable.tsx
│   ├── Modal.tsx
│   ├── ProgressBar.tsx
│   ├── Sidebar.tsx
│   ├── StatusBadge.tsx
│   └── ui/                        # shadcn/ui components
├── pages/
│   ├── LoginPage.tsx              # Dual-mode login (Staff + Learner)
│   ├── AttendanceSigningPage.tsx  # Public attendance signing
│   ├── coordinator/               # Coordinator module
│   ├── teacher/                   # Teacher module
│   ├── volunteer/                 # Volunteer module
│   └── learner/                   # Learner portal
│       └── LearnerPortal.tsx
├── data/
│   └── mockData.ts                # Sample data
├── types/
│   └── index.ts                   # TypeScript interfaces
└── styles/
    └── globals.css                # Design tokens and styles
```

## Key Principles

1. **Accessibility First**: Designed for users with varying levels of computer literacy
2. **Role-Based Access**: Each role sees only what's relevant to them
3. **Simplified Learner Experience**: No complex logins, clear navigation, visual feedback
4. **Data-Driven**: Track everything - attendance, progress, modules, assessments
5. **Government Standard**: Clean, professional, trustworthy design
6. **Barangay-Focused**: Classes organized by barangay for local management

## Technology Stack

- **React** with TypeScript
- **React Router** for routing
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **shadcn/ui** for base components

## Future Enhancements (With Backend)

Currently using mock data. With a real backend (e.g., Supabase):
- Persistent data storage
- Real-time updates
- File uploads for modules
- User authentication
- Advanced reporting
- Notifications system
- Bulk operations
- Data export capabilities

## Notes

- System is currently frontend-only with mock data
- All data resets on page refresh
- Passwords are not validated (demo mode)
- Learner login validates names against the mock learner list
- Attendance signing saves temporarily (4-second auto-reset)

---

Built with ❤️ for the Alternative Learning System (ALS)