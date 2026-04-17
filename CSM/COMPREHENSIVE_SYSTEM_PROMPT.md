# Campus Skill Marketplace (CSM) - Comprehensive System Prompt

**Version**: 2.0 | **Date**: April 16, 2026 | **Status**: Production-Ready Features Map

---

## TABLE OF CONTENTS

1. [Platform Overview & Entity Roles](#platform-overview--entity-roles)
2. [Complete Feature Map - Onboarding to Home](#complete-feature-map---onboarding-to-home)
3. [Admin Dashboard Ecosystem](#admin-dashboard-ecosystem)
4. [Student Ecosystem (28 Pages)](#student-ecosystem-28-pages)
5. [Client Ecosystem (22 Pages)](#client-ecosystem-22-pages)
6. [Student Verification System (NEW)](#student-verification-system-new)
7. [Nigerian Student Platform Specifications](#nigerian-student-platform-specifications)
8. [Technical Architecture & API Endpoints](#technical-architecture--api-endpoints)

---

## PLATFORM OVERVIEW & ENTITY ROLES

### **What is Campus Skill Marketplace (CSM)?**

CSM is a **secure, role-based marketplace platform** connecting university students (service providers) with clients who need tasks completed. The platform operates as a **peer-to-peer service economy** within academic communities, enabling students to earn while maintaining academic integrity and security.

---

### **THREE CORE ENTITY ROLES**

#### **1. ADMIN (Platform Authority)**

- **Primary Responsibility**: Platform governance, user management, fraud prevention, performance monitoring
- **Key Capabilities**:
  - View comprehensive platform analytics and KPIs
  - Manage all user accounts (approve, suspend, ban, verify)
  - Monitor transactions and flag suspicious activities
  - Review and moderate job listings and reviews
  - Configure platform-wide settings and policies
  - Generate detailed reports on platform health
  - Manage verification documents and student identities
  - Handle disputes and escalations
- **Access Level**: Full system access
- **Dashboard**: Analytics-driven with drill-down capabilities
- **Key Mindset**: Security, compliance, platform integrity

#### **2. STUDENT (Service Provider / Worker)**

- **Primary Responsibility**: Completing tasks, building reputation, managing earnings
- **Key Capabilities**:
  - Create and manage detailed professional profile
  - Browse and apply for job requests from clients
  - Add skills with proficiency levels and certifications
  - Maintain portfolio of completed work
  - Receive and respond to client messages in real-time
  - Receive notifications for new job opportunities
  - Process payments securely (P2P transfer or online payment)
  - Track earnings, payment history, and growth metrics
  - Manage bank account information for withdrawals
  - Submit and receive reviews for completed work
  - Manage profile privacy and security settings
  - Post custom job requests (reverse marketplace)
- **Access Level**: Personal data + marketplace access
- **Dashboard**: Performance-focused with earnings highlight
- **Key Mindset**: Skill-building, earning, reputation management

#### **3. CLIENT (Service Consumer / Employer)**

- **Primary Responsibility**: Finding qualified students, posting jobs, managing projects
- **Key Capabilities**:
  - Search and discover talented students with filters (skills, ratings, price)
  - View detailed student profiles and portfolios
  - Post job requests with specifications and budget
  - Send job requests to specific students or broadcast
  - Communicate with students through secure messaging
  - Receive and manage job applications
  - Process payments for completed work
  - Submit reviews and ratings for students
  - Track order history and project status
  - Manage payment methods and billing information
  - Create and maintain professional profile
  - Receive notifications on student responses
  - Cancel orders with appropriate refund policies
- **Access Level**: Full marketplace access
- **Dashboard**: Project-focused with active orders highlight
- **Key Mindset**: Finding quality, budget optimization, project management

---

## COMPLETE FEATURE MAP - ONBOARDING TO HOME

### **PHASE 0: ONBOARDING & AUTHENTICATION**

#### **A. Onboarding Page** ✅

**Route**: `/onboarding`
**Purpose**: Guide new users through platform orientation

**Features**:

- Welcome message with platform vision
- Step-by-step platform tour (3-5 steps):
  1. What CSM is (peer-to-peer student marketplace)
  2. How to earn as a student
  3. How to find students as a client
  4. Security & verification process
  5. Getting started next steps
- Visual walkthroughs with screenshots/GIFs
- "Skip Tour" option
- "Complete & Go to Registration" button
- Progress indicator (step 1 of 5, etc.)
- Responsive design for mobile-first experience

---

#### **B. Home/Landing Page** ✅

**Route**: `/`
**Purpose**: Inspire new users and communicate platform value

**Sections** (Top to Bottom):

1. **Navigation Bar**
   - Logo (CSM branding)
   - Navigation links: Home | Features | How It Works | Security
   - CTA buttons: Login | Register

2. **Hero Section**
   - Bold headline: "Earn Money While You Study"
   - Subheading: "Nigeria's Trusted Platform for Student Services"
   - Hero image (students working, collaboration)
   - Primary CTA button: "Join as Student" (bright blue, ₦ symbol nearby)
   - Secondary CTA button: "Find a Student" (outline style)
   - Quick stats: "2,500+ Students | ₦50M+ Paid Out | 4.8/5 Rating"

3. **How It Works Section** (3-step flow)
   - **For Students**:
     - Step 1: "Create Profile & Add Skills" (icon + 2 lines description)
     - Step 2: "Apply for Jobs or Get Requests" (icon + 2 lines description)
     - Step 3: "Get Paid via Bank Transfer or P2P" (icon + 2 lines description)
   - **For Clients**:
     - Step 1: "Post Job or Find Student" (icon + 2 lines description)
     - Step 2: "Message & Agree on Terms" (icon + 2 lines description)
     - Step 3: "Pay & Rate Student" (icon + 2 lines description)

4. **Features Showcase** (4-6 feature cards)
   - Card 1: "Secure Verification" - Face & ID verification ensures genuine students
   - Card 2: "Real-Time Messaging" - Chat with team members instantly
   - Card 3: "Multiple Payment Options" - Bank transfer or P2P, no delays
   - Card 4: "Protected Transactions" - All payments secured by platform escrow
   - Card 5: "Skill Verification" - Certified skills with portfolio proof
   - Card 6: "Dispute Resolution" - Fair admin mediation if issues arise

5. **Testimonials Section** (3-4 testimonials)
   - Format: Profile pic + name + role + quote + rating
   - Testimonial 1 (Student): "I earn ₦5,000-₦10,000 per task. CSM is flexible!"
   - Testimonial 2 (Client): "Found amazing students quickly. Worth every naira spent."
   - Testimonial 3 (Student): "The verification process gave me peace of mind."

6. **CTA Section** (Bottom)
   - Headline: "Ready to Get Started?"
   - Button: "Sign Up Free" (bright blue)
   - Subtext: "No credit card needed. Earn or hire today."

7. **Footer**
   - Company links: About | Blog | Security | Terms of Service | Privacy Policy
   - Contact: support@csm.ng
   - Social media links

---

#### **C. Authentication: Login Page** ✅

**Route**: `/login`
**Purpose**: Authenticate existing users

**Elements**:

- Role toggle/picker: "Student" | "Client" (icon + text, toggle design)
- Email/Username field with validation
- Password field with show/hide toggle
- "Keep me signed in for 30 days" checkbox
- "Forgot Password?" link
- Login button (full width, blue background)
- Social login (future enhancement): "Login with Google" button
- "New user?" link → Register page
- "Admin?" link → Admin Login page
- Error handling with clear messages
- Mock 1.2s loading animation (becomes real API call)

---

#### **D. Authentication: Register Page** ✅

**Route**: `/register`
**Purpose**: Create new user account

**Step 1: Role Selection** (Icon-based)

- "Register as Student" card (graduation cap icon)
- "Register as Client" card (briefcase icon)
- Selection is sticky and guides rest of form

**Step 2: Basic Information** (if Student selected)

- Full Name field
- Email field with validation (must be university email preferred, but not required)
- Phone number (Nigerian format +234...)
- Date of Birth
- University/Institution name (autocomplete from list)
- Level/Year (100, 200, 300, 400, etc.)
- Password field with strength meter (0-4 indicators)
- Confirm Password field
- Terms & Conditions checkbox + link
- Privacy Policy checkbox + link

**Step 3: Basic Information** (if Client selected)

- Business/Company Name
- Contact Person Name
- Email field
- Phone number (Nigerian format +234...)
- Business category (dropdown)
- Business address (optional)
- Password field with strength meter
- Confirm Password field
- Terms of Service checkbox
- Privacy Policy checkbox

**Step 4: Verification Setup** (Both roles)

- Email verification required (OTP sent, 6-digit code entry)
- Submit button

**Post-Registration**:

- Success message
- Redirect to Student Profile Setup (for students) or Client Dashboard (for clients)
- Email confirmation sent notification

---

#### **E. Authentication: Admin Login Page** ✅

**Route**: `/admin/login`
**Purpose**: Admin-only authentication

**Elements**:

- Admin-specific branding/styling
- Username field
- Password field with toggle
- "Remember me" checkbox
- Login button
- Error handling
- No registration link (admin-only, managed by super-admin)
- Link back to user login page

---

### **PHASE 1: STUDENT ECOSYSTEM**

#### **STUDENT DASHBOARD** ✅

**Route**: `/student/dashboard`
**Role**: Students' home after login

**Layout**: Header + Sidebar Navigation + Main Content

**Header Components**:

- User name greeting: "Welcome back, [Name]!"
- Date & time
- Search bar (find jobs or students)
- Notification bell with count badge
- Profile dropdown menu

**Sidebar Navigation**:

- Dashboard (home icon)
- Profile (user icon)
- Browse Jobs (briefcase icon)
- My Skills (star icon)
- Messages (chat icon) - with unread count badge
- Notifications (bell icon) - with unread count badge
- Post Job Request (plus icon)
- Earnings & Wallet (money icon)
- Settings (gear icon)
- Support & Help
- Logout

**Main Content Area**:

1. **Quick Stats Cards** (4 cards, top row):
   - "Active Jobs": Count + link to details
   - "Total Earnings": ₦X,XXX + link to earnings breakdown
   - "Rating": 4.8/5 stars + count of reviews
   - "Profile Views": X views in last 30 days

2. **Recent Jobs Applied Section** (if applicable):
   - List of 3-5 recent job cards
   - Each card shows: Job title | Client name | Budget (₦) | Status (Awaiting response / Accepted / Completed)
   - "View All Applications" link

3. **Notifications Section**:
   - Latest notifications: New job request | Client message | Job accepted | Payment received
   - "View All" link

4. **Skills Summary**:
   - Display top 3 skills with proficiency bars
   - "Complete Your Profile" encouragement if skills incomplete
   - "Add More Skills" button

5. **Recent Messages Preview**:
   - Latest 3 conversations
   - Brief preview of last message
   - Avatar of other party
   - Timestamp

6. **Earnings Chart** (Simple):
   - Last 30 days earnings graph (line or bar chart)
   - Total for month
   - Link to detailed payment history

7. **Call-to-Action Section**:
   - "Complete Your Profile" card (if profile < 80%)
   - "Verify Your Identity" card (if not yet verified)
   - "Add Bank Account" card (if not added)

---

#### **STUDENT PROFILE** ✅

**Route**: `/student/profile`
**Purpose**: Public portfolio displayed to clients

**Sections** (Scrollable):

1. **Header Section**:
   - Profile photo (large circular)
   - Edit button (pencil icon) - leads to edit profile
   - Share button (generates shareable link)
   - Bookmark button (for clients to save)
   - More options menu (report, block, etc.)
   - Name
   - Title/Headline (e.g., "UI/UX Designer | Web Developer")
   - Rating: ⭐ 4.8 (based on 12 reviews)
   - Location (State/City, generated from address)

2. **Quick Action Buttons**:
   - "Send Message" button (primary, for clients)
   - "Request Job" button (secondary, for clients)
   - "Share Profile" button
   - "View Reviews" link

3. **About Section**:
   - Bio/Description (max 500 characters)
   - Languages spoken: English, Yoruba, etc. (with proficiency levels)
   - Hourly rate or per-job rate (in ₦)
   - Response time: "Usually responds within 2 hours"
   - Member since: "March 2024"

4. **Skills Section**:
   - Display all skills in tags/badges
   - Each skill shows: Name | Proficiency (Beginner/Intermediate/Advanced/Expert)
   - Number of jobs completed for that skill (1 job, 5 jobs, etc.)
   - Skill endorsement count

5. **Portfolio Gallery**:
   - Grid of portfolio items (images/links/videos)
   - Each item: Thumbnail + title + brief description + skill used
   - Lightbox/modal view on click
   - "Add More Portfolio Items" link
   - Option to rearrange (drag-drop)

6. **Reviews Section**:
   - Display 5-star review system
   - Showing latest reviews first:
     - Client name + avatar
     - Star rating
     - Review text
     - Date
     - Skills rated for
     - Client verification badge (if verified client)
   - "View All Reviews" button (shows paginated list)
   - Review breakdown chart (5★: 80%, 4★: 15%, 3★: 5%, etc.)

7. **Social Links Section** (Optional):
   - Links to portfolio website
   - LinkedIn profile
   - GitHub profile (if developer)
   - Other portfolio links
   - Icons with links

8. **Recent Work Section**:
   - "Showing 3 recent completed jobs" (if any)
   - Job cards: Title | Client | Completion date | Budget

---

#### **STUDENT: BROWSE JOBS** ✅

**Route**: `/student/jobs`
**Purpose**: Discovery and application interface

**Top Section**:

- Search bar: "Search jobs, skills, clients..."
- Advanced filters sidebar (collapsible on mobile):
  - Category (dropdown): All | Design | Programming | Writing | Social Media | etc.
  - Budget range: ₦1,000 - ₦100,000+ (slider)
  - Job type: One-time | Flat-rate | Hourly
  - Skill matches (checkboxes of their skills)
  - Date posted: Last 24 hours | Last 7 days | With deadline | etc.
  - Client rating: 4.5+ only | 4+ only | All ratings
  - Apply button to apply filters
  - Clear all button

**Jobs List View**:

- Grid or list view toggle (icons)
- Jobs displayed in cards:
  - **Card Elements** (all on one card):
    - Client avatar + name (left side, small)
    - Job title (bold, large)
    - Job description (2-3 line summary)
    - Budget: "₦5,000 - ₦15,000" (highlighted in green)
    - Deadline: "Due in 3 days" (if applicable)
    - Required skills: Tags showing matching skills first
    - Difficulty: Beginner | Intermediate | Expert (icon indicator)
    - Status: "150 applications" (if visible) or "New" (if just posted)
    - Star rating: Client's rating (4.8/5)
    - Save button (bookmark icon)
    - Quick apply button or "View Details" button
  - Hover effect: Card lifts, shadow increases
  - Click: Opens job description page

**Pagination**: Show 10 jobs per page, paginate or infinite scroll

**Empty State**: "No jobs match your criteria. Try adjusting filters" with illustration

---

#### **STUDENT: SKILL MANAGEMENT** ✅

**Route**: `/student/skills`
**Purpose**: Add and manage professional skills

**Header**:

- "My Skills" title
- "Add New Skill" button (primary)

**Skills List**:

- Display current skills in grid/list format
- Each skill card shows:
  - Skill name (large)
  - Proficiency level (dropdown): Beginner | Intermediate | Advanced | Expert
  - Years of experience (can edit)
  - Number of jobs completed with this skill
  - Endorsement count / validation badge
  - Delete button (trash icon)
  - Edit button (pencil icon)

**Add Skill Modal** (triggered by "Add New Skill"):

- Skill name (autocomplete from predefined list)
- Proficiency level (radio selection)
- Years of experience (number input, 0-50)
- Certificate/verification upload (optional):
  - Upload image/PDF of certification
  - Or link to online credential
- Description (optional, max 100 chars)
- "Add Skill" button

**Skill Categories** (Optional grouping):

- Group skills by category if many exist:
  - Design (UI/UX, Graphic Design, etc.)
  - Programming (Python, Java, etc.)
  - Writing (Copywriting, Academic, etc.)
  - Social Media (Instagram, TikTok, etc.)
  - etc.

**Validation & Endorsement**:

- Admin or clients can "endorse" skills through badges
- Verified skills show checkmark badge
- Display: "Endorsed by 5 clients"

---

#### **STUDENT: POST JOB REQUEST** ✅

**Route**: `/student/post-job`
**Purpose**: Student initiates job by posting their own request

**Form Structure** (Multi-step or single page):

**Step 1: Basic Information**

- Job title (max 100 chars)
- Job description (max 1000 chars, rich text editor)
- Category (dropdown):
  - Design & Creative (UI/UX Design, Graphic Design, Illustration, Animation, Video Editing)
  - Programming (Web Development, App Development, Python, JavaScript, etc.)
  - Writing & Content (Blog Posts, Copywriting, Academic Papers, Social Media Content, Translation)
  - Business & Admin (Data Entry, Virtual Assistance, Transcription, Customer Service)
  - Social Media (Content Creation, Community Management, Influencer Services, Ads Management)
  - Marketing (SEO, Email Marketing, Social Media Ads, Brand Strategy)
  - Education & Tutoring (Subject Tutoring, Exam Prep, Language Teaching, Test Taking)
  - Personal Services (Fitness Training, Styling, Pet Sitting, Home Services - if applicable)

- Subcategory (if applicable)
- Difficulty level: Beginner | Intermediate | Advanced

**Step 2: Requirements & Details**

- Skills required (multi-select from their skill list + add custom)
- Timeline: ASAP | This week | Next week | 2-4 weeks | Flexible
- Duration: One-time | Ongoing | Rolling basis
- Files to provide (upload multiple): Brief, design specs, access credentials, etc.
- Special instructions or notes

**Step 3: Budget & Timeline**

- Budget type (radio):
  - Fixed price: ₦X,XXX (text input)
  - Hourly rate: ₦X per hour (number input)
  - Estimate: "₦1,000 - ₦5,000" (range inputs)
- Deadline date (date picker): End date for accepting proposals
- Budget currency: ₦ (Naira - locked for Nigerian platform)

**Step 4: Who to Invite**

- Open to all clients
- Send to specific clients (search + select multiple)
- Invite friends (optional)

**Step 5: Review & Confirm**

- Show all entered details in summary view
- Allow editing any section
- "Post Job Request" button
- Preview how it will appear to clients

**After Posting**:

- Success notification: "Job posted! Clients will start responding."
- Redirect to job details page showing edit/manage options
- In dashboard, job appears in "My Posted Jobs"

---

#### **STUDENT: MESSAGES** ✅

**Route**: `/student/messages`
**Purpose**: Communicate with clients about jobs

**Layout**: Two-column (left: conversations, right: chat)

**Left Sidebar**:

- "Messages" header
- New message button
- Search conversations box
- Conversation list:
  - For each conversation:
    - Avatar (client profile pic)
    - Name + title (Client name)
    - Last message preview (truncated, max 50 chars)
    - Timestamp (relative: "2 hours ago")
    - Unread count badge (if unread)
    - Online status indicator (green dot if online)
  - Click to select conversation
  - Long-press or right-click: Mark as read, Delete, Archive (future)

**Right Main Area** (Chat/Details):

- Conversation header:
  - Client avatar + name
  - Online status
  - View profile button
  - More options menu (Report, Block, etc.)
  - Close button (on mobile, collapses to show list)

- Chat messages area:
  - Chronological message display
  - Own messages: right-aligned, blue bubble
  - Receiver messages: left-aligned, gray bubble
  - Timestamp on messages
  - Read receipts: Checkmarks (single = sent, double = delivered, double blue = read)
  - Typing indicator: "Client is typing..."
  - Date separators between days

- Message input area:
  - Text input field with placeholder: "Type a message..."
  - Attachment button (paperclip): Upload files
  - Emoji button (😊): Emoji picker
  - Send button (arrow icon)
  - Character counter (for very long messages)

**Empty State**: "No messages yet. When clients reach out, they'll appear here."

**Special Features**:

- Job context links: "Related to: [Job Title]" (if message is about a specific job)
- Quick replies for common responses (future feature)
- Message search within conversation

---

#### **STUDENT: NOTIFICATIONS** ✅

**Route**: `/student/notifications`
**Purpose**: View and manage notifications

**Header**:

- "Notifications" title
- "Mark all as read" button
- Filter dropdown: All | Unread | Jobs | Messages | Payments | System

**Notifications List**:

- For each notification:
  - Type icon (briefcase for job, message for chat, money for payment, etc.)
  - Title (max 60 chars)
  - Description (max 120 chars)
  - Timestamp (relative)
  - Unread indicator (blue dot or highlight)
  - Action button or link (e.g., "View Job", "Reply", "See Details")
  - Dismiss button (X icon)

**Notification Types**:

1. **Job Notifications**:
   - "New job request from [Client]" → View job button
   - "Your application was accepted for [Job]" → View details
   - "[Client] viewed your profile" → View profile
   - "New job posted in [Skill]" → View job

2. **Message Notifications**:
   - "[Client] sent you a message" → Open chat
   - "New message from [Client]: [Preview]" → Go to conversation

3. **Payment Notifications**:
   - "Payment received: ₦5,000" → View receipt
   - "Payment processing: ₦X,XXX" → View status
   - "Earnings deposit successful" → View details

4. **Profile & Account**:
   - "Profile verification approved" → View profile
   - "New skill endorsement from [Client]" → View skill
   - "Your profile was viewed 5 times this week"
   - "Account security alert: New login from [Location]"

5. **System Notifications**:
   - "Platform updates: New features available"
   - "Maintenance scheduled: Tuesday 2 AM"

**Empty State**: "You have no notifications. Stay active to get updates!"

**Notification Settings Link**: Takes to Settings > Notifications where they can customize notification preferences

---

#### **STUDENT: EDIT PROFILE** ✅

**Route**: `/student/edit-profile`
**Purpose**: Update personal and professional information

**Sections** (can be tabbed or scrolling):

1. **Profile Photo**:
   - Current photo display (circular)
   - Upload new photo button
   - Supported formats: JPG, PNG (max 5MB)
   - Image cropper before upload
   - Remove photo button

2. **Basic Information**:
   - Full Name (text input, pre-filled)
   - Email (text input, pre-filled, cannot change here)
   - Phone number (pre-filled, can edit)
   - Date of Birth (date picker, pre-filled)
   - Location: State | City (pre-filled)
   - University/Institution (dropdown, pre-filled)
   - Current Level (dropdown, pre-filled)

3. **Professional Information**:
   - Headline/Title: "UI Designer | Creative Developer" (max 100 chars)
   - Bio/About: "Tell clients about yourself" (max 500 chars, rich text)
   - Hourly rate: ₦XXX (number input)
   - Per-job rate: ₦XXX (number input)
   - Response time: Dropdown (Usually within 1 hour | 4 hours | 12 hours | 24 hours)
   - Area of expertise: "What do you do best?" (max 200 chars)

4. **Contact & Social Media**:
   - Website/Portfolio URL
   - LinkedIn profile URL
   - GitHub profile URL (for developers)
   - Instagram handle (optional)
   - Twitter handle (optional)
   - WhatsApp number (optional, pre-filled)
   - WeChat ID (optional, for international clients)
   - Other social media (add more fields dynamically)

5. **Languages**:
   - Languages spoken (multi-select or checkboxes):
     - English (Proficiency: Native | Fluent | Basic)
     - Yoruba
     - Hausa
     - Igbo
     - French
     - Spanish
     - Other (text input)
   - Add language button for custom languages

6. **Skills** (Link to Skills page):
   - Display current skills as tags
   - Link text: "Edit Skills on Skill Management Page"

7. **Portfolio** (Manage portfolio items):
   - Display current portfolio items as thumbnails
   - Add portfolio item button → Opens form for:
     - Title
     - Description (max 200 chars)
     - Image/Link upload
     - Skills used (multi-select)
   - Edit existing items
   - Delete items
   - Drag to reorder

8. **Preferences**:
   - Job types I'm interested in: Checkboxes (One-time | Ongoing | Part-time | etc.)
   - Minimum project budget: ₦X (number input)
   - Availability calendar: Simple "Available" toggle
   - Preferred work hours: Text input or time picker

9. **Privacy Settings** (Preview):
   - Show profile publicly: Toggle
   - Show email: Toggle
   - Show phone: Toggle
   - Allow random messages: Toggle
   - Display link to settings page

10. **Save Changes**:
    - "Save Changes" button (primary)
    - "Cancel" button (secondary)
    - "Preview Profile" link (shows how it looks to others)

---

#### **STUDENT: JOB DESCRIPTION PAGE** ✅

**Route**: `/student/job/:jobId`
**Purpose**: View detailed job posting and apply

**Layout**:

- Back button (arrow)
- Job details section (main)
- Sidebar with action buttons

**Header**:

- Job title (large, bold)
- Client name + avatar (clickable to view profile)
- Client rating: 4.8/5 ⭐
- Posted X days ago
- Budget: ₦X,XXX (large, highlighted)
- Difficulty level: Beginner | Intermediate | Advanced

**Main Content**:

1. **Job Overview Cards** (3 cards):
   - Duration: "One-time" or "Ongoing"
   - Deadline: "Due in 5 days"
   - Applications: "25 people applied"

2. **Job Description**:
   - Full description (rich text)
   - Bullet points formatting

3. **Requirements**:
   - Required skills (tags)
   - Minimum experience level (if any)
   - Preferred qualifications
   - Specific tools or software needed

4. **Files & Attachments**:
   - Download links to job brief
   - Design specs, documents, etc.
   - File icon + size + download button for each

5. **About the Client**:
   - Client avatar + name (clickable)
   - Client rating: X/5 ⭐
   - Response time
   - Jobs posted
   - Hire rate
   - Member since date
   - "View Profile" button

6. **FAQs** (if provided by client):
   - Common questions about the job
   - Collapsible Q&A format

**Sidebar (Right, or bottom on mobile)**:

- "Apply Now" button (primary, large)
- "Save Job" button (secondary)
- "Message Client" button (secondary)
- "Report Job" button (text, warning style)

**Application Modal** (when "Apply Now" clicked):

- "Why should we hire you?" textarea (max 500 chars)
- Proposed timeline: Date picker
- Proposed price: ₦ input (optional override if job is flexible)
- Cover letter: Rich text editor (optional)
- Attach portfolio items (checkboxes of their portfolio)
- "Submit Application" button
- Success notification: "Application sent! You'll hear back soon."

---

#### **STUDENT: JOB APPLICATIONS & TRACKING** ✅

**Route**: `/student/applications`
**Purpose**: Manage sent applications

**Header**:

- "My Applications" title
- Filter tabs: All | Pending | Accepted | Rejected | Completed

**Applications List**:

- For each application:
  - Job title
  - Client name + avatar
  - Submission date
  - Budget
  - Status badge: "Awaiting response" | "Accepted" | "Rejected" | "In Progress" | "Completed"
  - Status color: Yellow (pending), Green (accepted), Red (rejected), Blue (in progress)
  - Action buttons based on status:
    - If pending: "Cancel Application" button
    - If accepted: "Start Work" and "Message Client" buttons
    - If rejected: "Apply Again" button
    - If in progress: "Mark Complete" and "Message Client" buttons

**Empty State**: "No applications yet. Browse jobs to get started!"

---

#### **STUDENT: POSTING OWN JOBS** (Post Job Request) ✅

**Route**: `/student/post-job` (Already covered above)

This allows students to be "reverse clients" - posting jobs they need done by other students.

---

#### **STUDENT: PAYMENT SYSTEM** ✅

**Routes**: `/student/payments/*`

##### **Payment Initiation Page**

**Route**: `/student/payment-init`
**Purpose**: Choose payment method for a job

**Scenario**: Client wants to pay student for completed work

**Payment Options** (Radio selection):

1. **Option 1: Direct Bank Transfer (P2P)**
   - Icon: Bank card
   - Description: "Get paid directly to your bank account"
   - Steps visible:
     - Student provides bank details
     - Client initiates transfer
     - Platform confirms receipt
     - Student verifies receipt
   - Advantages: "Direct, No transaction fee"
   - Processing time: "Usually same day"
   - Select this option button
   - Requires: Bank account verification (Step 2 of onboarding)

2. **Option 2: Platform Wallet / Escrow** (Future)
   - Icon: Wallet
   - Description: "Funds held in secure platform wallet"
   - Steps: Client funds wallet → Funds released after job completion → Withdraw to bank
   - Advantages: "Maximum protection, Dispute resolution ready"
   - Processing time: "1-2 business days"
   - Requirements: Verified account
   - Select option button

3. **Option 3: Mobile Money Transfer** (If applicable)
   - For MTN, Airtel, Glo, 9mobile in Nigeria
   - Requires phone number verification
   - Processing time: "Instant"
   - Select option button

**Selected Option Details Section**:

- Shows requirements to activate that option
- "Add Bank Account" button (if bank transfer selected but account not added)
- "Continue" button to next step

---

##### **Payment Methods Management**

**Route**: `/student/payment-methods`
**Purpose**: Manage payment receiving methods

**Tabs or sections**:

1. **Bank Accounts**:
   - List current saved bank accounts:
     - Bank name (e.g., GTBank, Access Bank)
     - Account number (last 4 digits shown: \*\*\*\*1234)
     - Account holder name
     - Status: Verified ✓ | Pending | Unverified
     - Add date
     - Primary account indicator (star)
     - Set as primary button
     - Remove button (X)
   - **Add Bank Account Button**:
     - Opens form:
       - Bank name (dropdown of Nigerian banks)
       - Account number (10-digit input with validation)
       - Account holder name (must match bank records)
       - Verification button: Transfers ₦1-2 to account, user confirms amount received
       - Save button

2. **Mobile Money Accounts** (If applicable):
   - Similar to bank accounts
   - Phone number
   - Provider (MTN, Airtel, etc.)
   - Status
   - Add/Remove options

3. **Payment History Quick Link**:
   - "View Payment History" link

---

##### **Payment Confirmation**

**Route**: `/student/payment-confirm/:jobId` or `/student/payment-confirm/:transactionId`
**Purpose**: Confirm payment receipt and release funds

**Scenario**: Client has initiated payment, student receives notification

**Payment Details**:

- Job title
- Client name + avatar
- Amount: ₦X,XXX (large, green)
- Payment method shown
- Expected arrival date/time
- Reference number
- Job completion date

**Verification Checklist**:

- ✓ Verified amount in account
- ✓ Confirmed with client (optional message exchange)
- ☐ Confirm receipt checkbox
- ☐ "I have received the payment" checkbox
- "Confirm Payment Received" button
- "Report Issue" button (if payment not received)

**After Confirmation**:

- Success notification: "Payment confirmed! Thank you for working with us."
- Auto-trigger: Release funds (if using escrow)
- Allow client to submit review

---

##### **Payment History**

**Route**: `/student/payment-history`
**Purpose**: View all past transactions

**Filters**:

- Date range (From | To)
- Status: All | Completed | Pending | Failed | Disputed
- Amount range: ₦X - ₦Y
- Payment method: All | Bank Transfer | Mobile Money | Wallet

**Transactions Table or List**:

- For each transaction:
  - Date
  - Job title (link to job details)
  - Client name (link to profile)
  - Amount: ₦X,XXX
  - Payment method icon + name
  - Status badge
  - Action: View/Download receipt button

**Summary Stats** (Top):

- Total earned this month: ₦X,XXX
- Total transactions: X
- Average transaction: ₦X,XXX
- Largest transaction: ₦X,XXX

**Export Option**: "Export as CSV" or "Download Report"

---

##### **Student Bank Account Management** (Add Bank)

**Route**: `/student/add-bank`
**Purpose**: Add new bank account for payouts

**Form**:

- Bank name (searchable dropdown): Select from comprehensive list of Nigerian banks
  - GTBank (Guaranty Trust Bank)
  - Access Bank
  - FirstBank
  - UBA
  - Zenith Bank
  - FCMB
  - Sterling Bank
  - Stanbic IBTC
  - Fidelity Bank
  - Wema Bank
  - Polaris Bank
  - etc.

- Account number (10-digit, validates format)
- Account holder name (text input, validates against bank records)
- Account type: Savings | Current
- Bank branch (optional)

**Verification Process**:

- "Verify Account" button
- System initiates micro-transaction (₦0.50-₦2.00)
- "Enter verification amount" field appears
  - Instructions: "We sent ₦X.XX to your account. Check your bank statement and enter the exact amount."
  - Input field
  - Submit button
- Success: "Account verified! You can now receive payments here."
- Save as primary account option

---

#### **STUDENT: REVIEWS & RATINGS** ✅

**Route**: `/student/reviews`
**Purpose**: View and submit reviews

**View Reviews** (Display section):

- "My Reviews from Clients" title
- Filter: All | 5 Star | 4 Star | 3 Star | 2 Star | 1 Star
- Overall rating card: Large star rating (4.8⭐) + "Based on 12 reviews"
- Rating breakdown bar chart:
  - 5 stars: ████████░ 80% (10 reviews)
  - 4 stars: ██░░░░░░░ 15% (2 reviews)
  - 3 stars: █░░░░░░░░ 5% (1 review)
  - etc.

- Review list:
  - For each review:
    - Client avatar + name
    - Star rating displayed as yellow stars
    - Review text (max 500 chars, show truncated with "Read more" button)
    - Date: "2 weeks ago"
    - Job they reviewed: "Completed: UI Design for App"
    - Helpful count: "5 people found this helpful"
    - Client verification badge if applicable

**Submit Review for Completed Job** (Form):

- Dialog/Modal triggered from dashboard or job completion
- "Rate your experience with [Client]" title
- Star rating selector (interactive, click to select 1-5 stars)
- "What did they do well?" (textarea, optional, max 200 chars)
- "Areas for improvement?" (textarea, optional, max 200 chars)
- "Would you work with them again?" Yes | No radio
- "Submit Review" button
- Success: "Review submitted! Thanks for your feedback."

---

#### **STUDENT: SECURITY & PRIVACY SETTINGS** ✅

**Route**: `/student/security`
**Purpose**: Account security and privacy controls

**Security Section**:

1. **Password Management**:
   - Current password (text input, required)
   - New password (text input with strength meter)
   - Confirm new password (text input)
   - Password requirements list: Min 8 chars, 1 uppercase, 1 number, 1 special char
   - "Change Password" button
   - Success notification

2. **Two-Factor Authentication (2FA)**:
   - Status: Disabled (with "Enable" button) | Enabled (with "Disable" button)
   - Description: "Add an extra layer of security"
   - Options:
     - SMS-based 2FA: "Receive code via SMS" (Setup button)
     - Authenticator app: "Use Google Authenticator" (Setup button)
     - Backup codes: "Generate backup codes" (if 2FA enabled)
   - Recovery codes display and download option
   - "Save Backup Codes" instruction

3. **Login Activity**:
   - "Active Sessions" title
   - Current session: "Chrome on Windows | Lagos, Nigeria | Your current device"
   - Recent logins list:
     - Date/Time
     - Device info (Chrome, Safari, Mobile app, etc.)
     - Location (City, Country)
     - IP address
     - "Sign out" button per session
   - "Sign out all other sessions" button

4. **Blocked Users**:
   - List of blocked users
   - Unblock button per user
   - "Unblock a user" search box

5. **Account Activity Alerts**:
   - Checkbox: "Get notified of login from new device"
   - Checkbox: "Get notified of unusual account activity"
   - Email address for notifications (pre-filled)

**Privacy Section** (`/student/privacy`):

1. **Profile Visibility**:
   - "Make my profile public" toggle (on/off)
   - If off: "Only students I've worked with can see my profile"
   - Description: "Public profiles are discoverable by clients"

2. **Contact Information**:
   - Checkbox: "Show email address on profile"
   - Checkbox: "Show phone number on profile"
   - Checkbox: "Show WhatsApp number on profile"
   - Checkbox: "Make email optionally discoverable for client searches"

3. **Activity Privacy**:
   - Checkbox: "Show when I was last active"
   - Checkbox: "Show my online status"

4. **Payment Information Privacy**:
   - Checkbox: "Show my hourly rate publicly"
   - Checkbox: "Show my revenue/earnings publicly"

5. **Communication Preferences**:
   - "Allow anyone to message me" toggle
   - "Only verified clients can message me" option
   - "Block messages from clients with <4 rating" option

6. **Data & Cookies**:
   - "Manage cookies" link
   - "Download my data" button (GDPR-like compliance)
   - "Delete account" button (dangerous action, requires password)

---

#### **STUDENT: SUPPORT PAGE** ✅

**Route**: `/student/support`
**Purpose**: Get help and contact support

**Sections**:

1. **FAQ Section**:
   - Search box: "Search help articles"
   - Categories:
     - Getting Started
     - Jobs & Applications
     - Payments & Earnings
     - Profile & Skills
     - Security & Privacy
     - Disputes & Issues
     - Technical Support
   - Popular questions displayed with articles

2. **Contact Support**:
   - "Submit a support ticket" button → Opens form:
     - Subject dropdown: Select category
     - Description: Textarea
     - Attachment: Upload screenshot/document
     - Email for response (pre-filled)
     - Submit button
   - "Chat with support" button (if live chat available)
   - Email address: support@csm.ng
   - WhatsApp: +234XXX
   - Response time: "Usually within 2 hours"

3. **Recent Support Tickets** (if any):
   - Ticket number
   - Subject
   - Status: Open | Resolved
   - Created date
   - Last updated
   - View details link

4. **Knowledge Base Links**:
   - "How to optimize your profile"
   - "Best practices to get hired"
   - "How to handle disputes"
   - "Payment troubleshooting"
   - etc.

---

### **PHASE 2: CLIENT ECOSYSTEM**

#### **CLIENT DASHBOARD** ✅

**Route**: `/client/dashboard`

**Similar to Student Dashboard but client-focused**:

**Header & Navigation**:

- Same structure as student (name greeting, notifications, profile menu)
- Different sidebar items:
  - Dashboard
  - Profile
  - Find Students (Search/Marketplace)
  - My Orders
  - Messages
  - Notifications
  - Post Job Request
  - Payment History
  - Settings

**Main Content**:

1. **Quick Stats Cards**:
   - "Active Orders": Count
   - "Total Spent": ₦X,XXX
   - "Orders Completed": Count
   - "Average Rating Given": X/5⭐

2. **Recent Orders Section**:
   - List of 3-5 recent orders:
     - Job title
     - Student name
     - Budget
     - Status (Awaiting start | In Progress | Completed | Delivered)
     - Days remaining (if deadline exists)
     - Action: Message | View Details | Mark Complete

3. **Messages Preview**:
   - Latest conversations with students

4. **Notifications Preview**:
   - Student accepted job
   - Student submitted deliverable
   - Message from student
   - etc.

5. **Recommended Students** (Optional):
   - Grid of 3-4 student cards showing:
     - Avatar + name
     - Skills
     - Rating
     - Hourly rate
     - Profile link

6. **Recent Activity**:
   - Timeline of recent actions (ordered jobs, paid, reviewed, etc.)

---

#### **CLIENT PROFILE** ✅

**Route**: `/client/profile`

**Similar to Student Profile but shows**:

- Client avatar/company logo
- Company name
- Logo or company branding
- Rating: X/5 (based on reviews from students)
- Total jobs posted
- Total budget spent: ₦X,XXX
- Contact information (if they choose to display)
- About/Description
- Business category
- Verification badge (if verified)
- Reviews left for students (showing client's rating behavior)
- Message button (for students wanting to inquire)
- Share/Bookmark buttons

---

#### **CLIENT: SEARCH STUDENTS** ✅

**Route**: `/client/search`
**Purpose**: Discover and filter available students

**Layout**: Similar to student job browsing

**Search & Filters** (Top/Left sidebar):

- Search bar: "Find a student by name, skill, or specialty..."
- Filter options:
  - Skills (multi-select, autocomplete): UI Design | Programming | Writing | etc.
  - Rating: 4.5+ | 4+ | 3.5+ | All (slider)
  - Price range: Hourly rate slider (₦0 - ₦50,000+)
  - Availability: Available now | Busy | Offline
  - Experience level: Beginner | Intermediate | Expert
  - Verified students only: Toggle
  - Location: State filter (All | Lagos | Abuja | etc.)
  - Recent activity: Last active within (24 hours | 7 days | 30 days)
  - Jobs completed: 0-10 | 10-50 | 50+ (checkbox filter)
  - Apply filters button

**Students Grid/List**:

- For each student card:
  - Avatar + name
  - Title/Headline
  - Rating: 4.8/5 ⭐ (X reviews)
  - Top skills (3 shown as tags)
  - Hourly rate: ₦X
  - Jobs completed: X
  - Response time: "Responds in 2 hours"
  - Badge: "Verified" or "Trusted" if applicable
  - Action buttons:
    - "View Profile" button
    - "Request Job" button
    - "Message" button
    - Save/Bookmark button

**Pagination**: 12 students per page

**Empty State**: "No students match your criteria. Try adjusting filters."

---

#### **CLIENT: BROWSE STUDENT PROFILE** ✅

**Route**: `/client/student/:studentId`

**Similar to Student Profile view** but client is viewing from different perspective:

- Less focus on client sending message (no button)
- More focus on "Request Job" button (prominent)
- "Send Job Request" button
- Show student's reviews from other clients
- Show portfolio prominently (for client to verify skills)
- Quick action: "Hire" or "Request a Proposal"

**Additional Features for Clients**:

- "Request Specific Job" button → Opens form:
  - Select job category
  - Brief description of what you need
  - Budget
  - Deadline
  - Files to attach
  - Send request button
- "Message Student about Custom Job" button
- "Add to Favorites" button (bookmark)

---

#### **CLIENT: POST JOB REQUEST** ✅

**Route**: `/client/post-job`

**Multi-step form similar to student's but for clients**:

**Step 1: Job Basics**

- Job title
- Job description (rich text)
- Category (same list as student's)
- Subcategory

**Step 2: Requirements**

- Required skills (multi-select)
- Experience level needed
- Specific instructions
- Files to provide (upload)

**Step 3: Budget & Timeline**

- Budget type: Fixed price | Hourly (if hiring for extended work)
- Budget amount: ₦X,XXX
- Deadline: Date picker
- Preferred work arrangement: One-time | Ongoing | Project-based

**Step 4: Invite Students** (Optional):

- Public to all
- Specific students (search + select)
- Send invitations with custom message

**Step 5: Review & Post**:

- Show summary
- Confirm and post

---

#### **CLIENT: MY ORDERS** ✅

**Route**: `/client/orders`
**Purpose**: Track all active and past projects

**Header**:

- "My Orders" title
- Filter tabs: All | Active | Completed | Cancelled | Disputed

**Orders List**:

- For each order:
  - Order number/ID
  - Job title
  - Student name + avatar
  - Status: "In Progress" | "Awaiting Delivery" | "Completed" | "Cancelled"
  - Budget: ₦X,XXX
  - Progress bar (if applicable): 0% - 100%
  - Due date / Remaining days
  - Action buttons:
    - "Message Student"
    - "View Details"
    - "Cancel Order" (if still in progress)
    - "Download Deliverable" (if completed)
    - "Pay" (if awaiting payment)
    - "Submit Review" (if just completed)

**Empty State**: "You haven't placed any orders yet."

---

#### **CLIENT: SEND JOB REQUEST** ✅

**Route**: `/client/send-job/:studentId` or Modal from student profile

**Form Fields**:

- Job title
- Description (what you need done)
- Budget: ₦X,XXX
- Deadline: Date picker
- Files (upload specifications)
- Special instructions

**Send button** → Notification sent to student
**Success**: "Job request sent! You'll hear back within 24 hours."

---

#### **CLIENT: CHOOSE & MANAGE STUDENTS**

**Route**: `/client/orders/:orderId`

**Order Detail View**:

- Order number
- Job details
- Student assigned (name, avatar, rating)
- Timeline:
  - Started date
  - Due date
  - Days remaining (if in progress)
- Budget: Amount | Payment status
- Communication section (chat)
- Deliverables section:
  - Checklist of deliverables
  - Submission area (student uploads work)
  - Review area (client can request revisions)
- Actions:
  - Send message
  - Cancel order
  - Request revision
  - Mark complete
  - Pay/Release funds
  - Leave review

---

#### **CLIENT: CANCEL ORDER** ✅

**Route**: `/client/cancel-order/:orderId`

**Cancellation Modal/Page**:

- "Cancel Order?" title
- Order details reminder
- Reason for cancellation (dropdown):
  - Found a better option
  - No longer needed
  - Budget change
  - Student not meeting expectations
  - Other (specify)
- Refund policy information:
  - If within 24 hours: Full refund
  - If in progress: Discuss with student first
  - Late-stage cancellation: Partial refund (based on work done)
- "Send message to student" toggle (explain cancellation)
- Confirm cancellation button
- Success: Confirmation of cancellation and refund process

---

#### **CLIENT: MESSAGES** ✅

**Route**: `/client/messages`

**Similar to Student Messages** but communicating with students about jobs

---

#### **CLIENT: NOTIFICATIONS** ✅

**Route**: `/client/notifications`

**Similar notification types** but from client perspective:

- "Student applied to your job"
- "Student sent you a message"
- "Student started work on your job"
- "Student submitted deliverable"
- "Payment processed"
- etc.

---

#### **CLIENT: PAYMENT & BILLING** ✅

**Route**: `/client/payments/*`

##### **Payment Methods**

**Route**: `/client/payment-methods`

- Credit/Debit card: Add card button, displays saved cards
- Bank transfer setup (for payments to students)
- Payment history quick link

##### **Payment History**

**Route**: `/client/payment-history`

- List of all payments made to students
- Filter by date, student, amount, status
- Download receipts

##### **Payment Confirmation**

**Route**: `/client/payment-confirm/:orderId`

- Confirms payment made to student
- Shows transaction details
- Watermark receipt

---

#### **CLIENT: REVIEWS & RATINGS** ✅

**Route**: `/client/reviews`

**Manage Reviews Left for Students**:

- List of reviews client has left for students
- Edit review option
- Delete review option (with reason)
- Filter: Pending (need to write) | Completed (written)

**Write Review Modal**:

- "Rate your experience with [Student]" title
- Star rating (1-5)
- What went well: Textarea
- What could improve: Textarea
- "Would you hire them again?": Yes | No
- Submit button

---

#### **CLIENT: SETTINGS** ✅

**Route**: `/client/settings`

**Similar to student settings** but with client-specific options:

- Profile settings
- Business information
- Payment defaults
- Notification preferences
- Privacy settings
- Security settings

---

### **PHASE 3: ADMIN ECOSYSTEM**

#### **ADMIN LOGIN** ✅

**Route**: `/admin/login`

(Already covered above)

---

#### **ADMIN DASHBOARD** ✅

**Route**: `/admin/dashboard`

**Header**:

- Admin branding
- Time and date
- Admin name + profile dropdown
- Logout button

**Sidebar Navigation**:

- Dashboard
- Users Management
- Jobs & Orders
- Transactions & Payments
- Reports & Analytics
- Disputes & Escalations
- Settings
- Logs & Activity
- Support Tickets

**Main Dashboard Content**:

1. **Key Performance Indicators (KPIs)** - Metric Cards\*\*:
   - "Total Users": XXX (with growth trend ↑5%)
   - "Active Students": XXX (with daily active metric)
   - "Registered Clients": XXX
   - "Total Jobs Posted": XXX
   - "Total Transactions": ₦X.XM (with trend)
   - "Average Rating": 4.7/5 (platform average)
   - "Platform Commission": ₦X.XXK (this month)
   - "Verified Users": X% (percentage)

2. **Charts & Visualizations**:
   - Revenue chart (last 30 days, line or bar):
     - Show daily commission earned
   - User growth chart:
     - New students this month
     - New clients this month
   - Top categories:
     - Bar chart of most popular job categories
   - Transaction status breakdown:
     - Pie chart: Completed (%) | Pending (%) | Failed (%)

3. **Recent Activity Feed**:
   - New registrations
   - Recent disputes filed
   - Suspicious transactions flagged
   - System alerts
   - Each with timestamp and quick action

4. **Alerts & Notifications Banner**:
   - Critical: High chargeback rate detected
   - Warning: Unusual activity on account X
   - Informational: Scheduled maintenance notice
   - Red/Yellow/Blue color coding

5. **Quick Actions** (Buttons):
   - Verify Student
   - Review Dispute
   - Suspend User
   - View Recent Transactions
   - Generate Report

---

#### **ADMIN: USERS MANAGEMENT** ✅

**Route**: `/admin/users`

**Header**:

- "User Management" title
- Search bar (by name, email, user ID, or phone)
- Filter options (collapsible):
  - Role: All | Student | Client | Admin
  - Status: All | Active | Suspended | Banned | Pending Verification
  - Verification: All | Verified | Unverified | Pending
  - Registration date range: From | To
  - Apply filters button

**Users Table** (or advanced list view):
| Column | Details |
|--------|---------|
| User ID | Unique identifier |
| Name | Full name (clickable, goes to details) |
| Email | Email address |
| Role | Student/Client/Admin badge |
| Status | Active/Suspended/Banned badge |
| Joined | Registration date |
| Last Activity | "2 hours ago" or timestamp |
| Verification | Verified ✓ / Pending / Unverified badge |
| Actions | View | Edit | Suspend | Verify | Ban | Delete (if needed) |

**Pagination**: 25 users per page

**Bulk Actions** (at top):

- Select all button
- Checkboxes per user
- Bulk action dropdown: Verify | Suspend | Ban | Delete
- Execute button

**Empty State**: "No users match criteria"

---

#### **ADMIN: USER DETAILS** ✅

**Route**: `/admin/users/:userId`

**Detailed User Profile View**:

1. **Personal Information**:
   - Avatar/Photo
   - Full name
   - Email
   - Phone number
   - Date of birth
   - Registration date
   - Last login: Date/time
   - IP addresses used

2. **Role-Specific Info**:
   - **If Student**:
     - University/Institution
     - Current Level
     - Verified skills
     - Portfolio items count
     - Reviews received: X (link to reviews)
     - Jobs completed: X
     - Total earnings: ₦X,XXX
   - **If Client**:
     - Business name
     - Business category
     - Jobs posted: X
     - Total spent: ₦X,XXX
     - Students hired: X unique
     - Average rating given: X/5

3. **Verification Status**:
   - Email verified: ✓ Date | ✗ Pending
   - Phone verified: ✓ Date | ✗ Pending
   - ID verification: ✓ Date | ✗ Pending
   - Face verification: ✓ Date | ✗ Pending (NEW - See Student Verification Section)
   - Bank account verified: ✓ Date | ✗ Pending (if applicable)
   - Student verification: Status badge

4. **Activity Log**:
   - Recent actions (logins, job posts, payments, etc.)
   - Timestamp for each
   - Scrollable/paginated list

5. **Financial Information**:
   - Account balance: ₦X,XXX (if applicable)
   - Total commission paid: ₦X,XXX
   - Outstanding payments: ₦X,XXX
   - Transaction history (table with details)

6. **Security**:
   - 2FA enabled: Yes/No badge
   - Password last changed: Date
   - Sessions logged in from (table): Device | Location | IP | Last seen
   - Suspicious activity flag: None | Flagged

7. **Notes & Flags** (Admin-only):
   - Admin notes field (textarea) to document issues/concerns
   - Trust score: Low | Medium | High (visual indicator)
   - Risk level: Low | Medium | High (color-coded)
   - Black list status: Not blacklisted | Blacklisted (with reason)

8. **Admin Actions** (Buttons/Dropdown):
   - **Verify** button (if pending verification)
   - **Send Message** button (notify user)
   - **Suspend Account** button → Confirm modal with reason
   - **Ban User** button → Confirm modal with reason and notification
   - **Reset Password** button → Send reset email
   - **View Messages** button (see user's communication)
   - **View Transactions** button (see all payments)
   - **Force 2FA** button (require user to set up 2FA)
   - **Refund Transaction** button (process refund, if needed)

---

#### **ADMIN: JOBS & ORDERS MANAGEMENT**

**Route**: `/admin/jobs` (or `/admin/orders`)

**Similar to user management** but for jobs/orders:

**Filters**:

- Status: All | Active | Completed | Cancelled | Disputed | On Hold
- Category: All | [list of categories]
- Posted by (if client): Search by name
- Assigned to (if student): Search by name
- Date range: From | To
- Budget range: ₦X - ₦Y
- Flagged only: Toggle (show only jobs flagged for review)

**Jobs/Orders Table**:
| Column | Details |
|--------|---------|
| Job ID | Unique ID |
| Title | Job title (clickable) |
| Client | Client name (clickable) |
| Student | Student name (clickable) if assigned |
| Category | Job category |
| Budget | ₦X,XXX |
| Status | Badge color-coded |
| Posted | Date posted |
| Due | Due date (if applicable) |
| Actions | View | Moderate | Flag | Suspend |

**Job Details Page**:

- Full job information
- Client & student details
- Messages/communication thread
- Files and deliverables
- Dispute flag (if any)
- Admin notes field
- Moderation actions: Approve | Reject | Flag | Suspend

---

#### **ADMIN: TRANSACTIONS & PAYMENTS** ✅

**Route**: `/admin/transactions`

**Dashboard View**:

**KPI Cards**:

- Total transactions this month: ₦X,XXX
- Total fees collected: ₦X,XXX
- Pending payouts: ₦X,XXX
- Failed transactions: X

**Filters**:

- Status: All | Completed | Pending | Failed | Refunded | Disputed
- Transaction type: All | Payment to Student | Refund | Commission
- Date range
- Amount range
- User (search)

**Transactions Table**:
| Column | Details |
|--------|---------|
| Transaction ID | Unique ID |
| Type | Payment / Refund / Commission |
| From | Who paid |
| To | Who received |
| Amount | ₦X,XXX |
| Fee | ₦X |
| Status | Badge |
| Date | Date/time |
| Actions | View | Refund | Dispute | Flag |

**Transaction Details**:

- Full payment information
- Payment method
- Bank details
- Reference number
- Receipts and proof
- Admin action buttons: Refund | Manually approve | Investigate | Flag for fraud

---

#### **ADMIN: REPORTS & ANALYTICS** ✅

**Route**: `/admin/reports`

**Report Sections**:

1. **User Reports**:
   - New registrations (by day, week, month)
   - User retention (how many return)
   - Churn rate (users leaving)
   - User segmentation (students vs clients)

2. **Job/Business Reports**:
   - Jobs posted (trend)
   - Job categories popularity
   - Average job budget
   - Completion rate
   - Time to completion

3. **Revenue Reports**:
   - Commission earned (by period, category, etc.)
   - Revenue trend
   - Top "earners" (platform revenue - by job category, students, etc.)
   - Payout history

4. **Quality Reports**:
   - Average ratings (student & client)
   - Review count by rating
   - Disputes filed
   - Refund rate

**Export Options**:

- Filter report by date range
- Download as PDF | CSV | Excel

---

#### **ADMIN: DISPUTES & ESCALATIONS** ✅

**Route**: `/admin/disputes`

**Active Disputes List**:

- Dispute ID
- Job/Order involved
- Parties involved (student & client names)
- Issue description (brief)
- Status: Open | In Progress | Resolved | Escalated
- Filed date
- Actions: View details | Resolve | Escalate | Message parties

**Dispute Details Page**:

- Full dispute information
- Messages between parties
- Evidence/attachments
- Resolution options:
  - Release funds to student
  - Refund to client
  - Split payment
  - Custom resolution
- Admin resolution field (text area to explain decision)
- Send decision button

---

#### **ADMIN: SETTINGS** ✅

**Route**: `/admin/settings`

**Configuration Options**:

1. **Platform Settings**:
   - Platform name: "Campus Skill Marketplace"
   - Commission rate: X% (edit percentage taken per transaction)
   - Minimum job budget: ₦X
   - Maximum job budget: ₦X (if any)
   - Currency: ₦ (Naira - locked for Nigerian platform)

2. **Verification Settings**:
   - Require email verification: Toggle
   - Require phone verification: Toggle
   - Require ID verification: Toggle (and required document types)
   - Require face verification: Toggle
   - Require student verification: Toggle (for students)
   - Auto-verify trusted users after X transactions: Toggle

3. **Payment Settings**:
   - Enable bank transfers: Toggle
   - Enable mobile money: Toggle
   - Processing fees: Set percentage or flat fee
   - Payout schedule: Weekly / Bi-weekly / Monthly
   - Minimum payout amount: ₦X

4. **Email & Notifications**:
   - Email service provider settings
   - Email templates (customizable)
   - SMS settings (if using SMS)
   - Notification channels (email, SMS, in-app)

5. **Security**:
   - Require 2FA for users: Toggle
   - Password policy: Min length, complexity requirements
   - Session timeout: X minutes
   - IP whitelist (for admin access): Add/remove IPs

6. **Content Moderation**:
   - Banned words list (comma-separated)
   - Auto-moderate flagged content: Toggle
   - Require approval for: New users | New jobs | New reviews (checkboxes)

7. **Support**:
   - Support email address
   - Support phone number
   - SLA response time: X hours

8. **API Settings** (if offering API):
   - API keys management
   - Rate limiting settings
   - Documentation link

---

---

## ADMIN DASHBOARD ECOSYSTEM

### **Admin-Specific Features**:

1. **Real-time Monitoring**:
   - System health dashboard (uptime, errors, performance)
   - Active users chart
   - Transactions per minute chart
   - Alert system (critical issues)

2. **Bulk Operations**:
   - Bulk verify users
   - Bulk send notifications
   - Bulk suspend/ban users
   - Bulk process refunds

3. **Admin Activity Log**:
   - Track all admin actions (who did what, when)
   - Audit trail for compliance

4. **Help & Documentation**:
   - Admin guide/manual
   - FAQ for common admin tasks
   - Contact to support/developers

---

## STUDENT VERIFICATION SYSTEM (NEW)

### **Critical Feature for Campus Marketplace Trust**

**Purpose**: Verify that users are genuinely university students and prevent fraud

### **Verification Flow** (Multi-step):

#### **Step 1: Student ID Verification**

**Route**: `/verify/student-id` or Modal from registration/dashboard

**Upload Section**:

- Student ID image upload (JPG/PNG, max 5MB)
- Supported formats:
  - Physical ID card (front and back)
  - School digital ID
  - University verification letter
  - Admission letter
  - School fees receipt showing current status

**Verification Process**:

- Admin receives upload notification
- Admin manually verifies:
  - ID is current/valid (not expired)
  - Student name matches account name
  - Student ID number is unique
  - University is recognized in the system
  - Current year/level matches claim

**Status Indicators**:

- Pending review (showing document submitted)
- ID verified ✓ (shows date verified and verifying admin)
- Rejected (with reason for rejection)

**Rejection Reasons** (if applicable):

- "ID photo unclear - please resubmit"
- "ID appears expired"
- "Name mismatch with account"
- "Document not recognized as valid student ID"
- "Document is not from accredited institution"

**Resubmit Option**: If rejected, allow student to resubmit with improvements

---

#### **Step 2: Face Verification** ✅ (NEW)

**Route**: `/verify/face-verification` or Modal from dashboard

**Liveness Detection & Facial Recognition**:

**Setup Instructions**:

- "We need to verify your identity using face recognition"
- "Make sure you're in a well-lit area"
- "Position your face in the center of the screen"
- "Remove any sunglasses or hats"
- "Look directly at the camera"

**Face Capture Process**:

- User enables webcam (browser permission required)
- Face detection box appears on screen (guidance: position face in center)
- User must:
  - Face forward (10 seconds)
  - Turn head left (5 seconds)
  - Turn head right (5 seconds)
  - Blink or smile (liveness check)
  - System captures multiple angles

**Verification Steps**:

1. Capture initial face photo (from registration or earlier upload)
2. Compare captured face with student ID photo uploaded earlier
3. Perform liveness detection (ensure real person, not photo)
4. Machine learning algorithm returns match score (%)
   - 95%+ match = Verified ✓
   - 85-94% = Manual review required
   - <85% = Rejected, ask to retry

**Status Feedback During Process**:

- "Detecting face..." (spinner)
- "Face detected" (green checkmark)
- "Analyzing..." (processing)
- "Processing complete" (green) or "Error - please retry" (red)

**Retry Mechanism**:

- If first attempt fails:
  - Provide feedback: "Please ensure better lighting" or "Face is partially obscured"
  - Allow up to 3 retry attempts
  - After 3 failures, require manual admin review

**Result Screen**:

- ✓ "Face Verification Complete!" (if successful)
  - "Your identity has been verified"
  - "Student status: Verified ✓"
  - Date verified: April 16, 2026
  - Redirect to dashboard or continue registration

- ✗ "Verification Failed" (if unsuccessful)
  - Reason: "Face match score too low (78%)"
  - Retry button or option for manual review
  - "Request Manual Review" button

---

#### **Step 3: Combined Verification Badge**

**Display on Student Profile**:

- If both ID and Face verified:
  - Blue "Verified Student" badge on profile
  - Shows: "✓ Verified April 16, 2026"
  - Clients see this badge and trust it
  - Profile indicates "This student has been identity verified"

**Unverified Student Display**:

- Gray "Unverified" badge
- Clients can see verification status
- Affects client's confidence in hiring
- Reminder notification: "Complete verification to increase hire chances"

---

#### **Admin Verification Management**

**Route**: `/admin/verification`

**Pending Verifications Queue**:

- List of pending face verifications requiring manual review
- Each entry shows:
  - Student name + ID
  - Match score (85-94%)
  - Photos side-by-side (ID vs captured face)
  - Uploaded documents
  - Admin actions:
    - Approve button → Mark as verified
    - Reject button → Enter rejection reason
    - Request more docs button
    - Flag for investigation button

**Verification Statistics**:

- Total students verified: X
- Pending reviews: X
- Rejected: X
- Re-verification rate: X%

---

### **Benefits of Dual Verification**:

1. **Security**: Prevents fake accounts and catfishing
2. **Trust**: Clients know they're hiring real students
3. **Compliance**: Ensures age verification and eligibility
4. **Fraud Prevention**: Unique faces + valid IDs = verification
5. **Accountability**: Harder to engage in unethical behavior when identity verified

---

## NIGERIAN STUDENT PLATFORM SPECIFICATIONS

### **Currency & Payment Localization**

**Currency Symbol ₦ (Naira)**:

- All prices displayed with ₦ prefix (NOT $)
- Example: ₦5,000 or ₦1,250
- Breakdown format: ₦5,000.00 for precision
- Payment methods in NGN (Nigerian Naira)

**Nigerian Banks** (Payment Method Dropdown):

```
Popular:
- GTBank (Guaranty Trust Bank)
- Access Bank
- FirstBank
- UBA (United Bank for Africa)
- Zenith Bank

Others:
- FCMB
- Sterling Bank
- Stanbic IBTC
- Fidelity Bank
- Wema Bank
- Polaris Bank
- Ecobank
- Jaiz Bank
- Heritage Bank
- Union Bank
```

**Mobile Money Providers**:

- MTN Mobile Money
- Airtel Money
- Glo Mobile
- 9mobile Money

**Phone Number Format**:

- Nigerian format: +234XXXXXXXXXX or 0XXXXXXXXXX
- Validation: 11 digits (starting with +234 or 0)
- WhatsApp integration: Use Nigerian numbers

**Language & Localization**:

- Primary language: English
- Support for:
  - Yoruba
  - Igbo
  - Hausa
  - Other major Nigerian languages (future)
- Date format: DD/MM/YYYY (e.g., 16/04/2026)
- Time format: 24-hour (HH:MM) or 12-hour AM/PM (user preference)
- Timezone: WAT (West Africa Time, UTC+1)

**Nigerian University Support**:

- Institution list includes:
  - University of Lagos (UNILAG)
  - University of Nigeria Nsukka (UNN)
  - Obafemi Awolowo University (OAU)
  - University of Ibadan (UI)
  - Babcock University
  - Federal University of Technology Akure (FUTA)
  - University of Benin (UNIBEN)
  - Ahmadu Bello University (ABU)
  - etc. (100+ Nigerian universities/institutions)

**Level/Year Identification**:

- 100 (First Year) / 200 (Second Year) / 300 (Third Year) / 400 (Fourth Year) / 500 (Fifth Year) / 600 (Sixth Year) - for medical/longer programs
- Or: 1st Year / 2nd Year / 3rd Year / 4th Year

**Student Verification Documents Accepted**:

- JAMB/UTME Result
- Student ID card
- School fees receipt (current year)
- Admission letter
- Graduation certificate (for alumni)
- School verification letter
- Digital credentials from institution

**Compliance & Regulations**:

- GDPR-like privacy (for Nigerian users)
- Data protection: Store personal data securely, encrypt sensitive info
- Tax withholding: If applicable (admin may withhold taxes on earnings above threshold)
- Terms of Service: Include Nigerian consumer protection guidelines
- Dispute resolution: Follow FIRS regulations or Nigerian dispute resolution

---

## TECHNICAL ARCHITECTURE & API ENDPOINTS

### **Frontend Stack** ✅:

- React 19.2
- React Router 7.13
- Tailwind CSS 4.2
- Vite (build tool)
- Context API (state management - to be expanded to AuthContext + Redux if needed)

### **Backend Stack** ✅:

- Node.js + Express.js
- MongoDB + Mongoose (database)
- JWT authentication
- bcryptjs (password hashing)
- Environment variables (.env)
- Error handling middleware
- CORS enabled for frontend

### **Key API Endpoints** (Backend Available):

#### **Authentication**:

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current logged-in user
- `POST /api/auth/refresh-token` - Refresh JWT token

#### **Users**:

- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/:id/jobs` - Get user's jobs (student/client)
- `GET /api/users/:id/reviews` - Get user's reviews

#### **Jobs**:

- `GET /api/jobs` - Get all jobs (with filters)
- `POST /api/jobs` - Create new job
- `GET /api/jobs/:id` - Get job details
- `PUT /api/jobs/:id` - Update job
- `DELETE /api/jobs/:id` - Delete job
- `POST /api/jobs/:id/apply` - Student applies for job
- `GET /api/jobs/:id/applications` - Get job applications
- `PUT /api/jobs/:id/applications/:appId/accept` - Accept application

#### **Messages**:

- `GET /api/messages` - Get all conversations
- `GET /api/messages/:conversationId` - Get messages in conversation
- `POST /api/messages` - Send message
- `PUT /api/messages/:messageId/read` - Mark message as read
- `DELETE /api/messages/:messageId` - Delete message

#### **Transactions/Payments**:

- `GET /api/transactions` - Get all transactions
- `POST /api/transactions` - Create transaction
- `GET /api/transactions/:id` - Get transaction details
- `PUT /api/transactions/:id/status` - Update transaction status
- `POST /api/transactions/:id/refund` - Process refund

#### **Reviews**:

- `GET /api/reviews` - Get all reviews
- `POST /api/reviews` - Submit review
- `GET /api/reviews/:userId` - Get reviews for a user
- `PUT /api/reviews/:id` - Edit review
- `DELETE /api/reviews/:id` - Delete review

#### **Verification** (NEW):

- `POST /api/verification/student-id` - Submit student ID for verification
- `POST /api/verification/face` - Submit face for verification
- `GET /api/verification/status` - Check verification status
- `GET /api/admin/verification/pending` - Admin: Get pending verifications
- `PUT /api/admin/verification/:id/approve` - Admin: Approve verification
- `PUT /api/admin/verification/:id/reject` - Admin: Reject verification

---

## IMPLEMENTATION PRIORITY

### **Phase 1: Critical Path** (MVP):

1. ✅ Landing page
2. ✅ Authentication (Login/Register)
3. ✅ Student dashboard
4. ✅ Client dashboard
5. ✅ Admin dashboard
6. ✅ Browse jobs/students
7. ⚠️ Student ID verification (NEW - HIGH PRIORITY)
8. ⚠️ Face verification (NEW - HIGH PRIORITY)
9. ⚠️ Messaging system (real backend integration)
10. ⚠️ Payment system (real integration)

### **Phase 2: Core Features**:

11. Job applications workflow
12. Review & rating system
13. Earnings tracking
14. Order management
15. Dispute resolution

### **Phase 3: Enhancement**:

16. Advanced filtering
17. Notification system (real-time)
18. Admin tools finalization
19. Analytics dashboard refinement
20. Mobile app (React Native)

---

## SUMMARY

This CSM platform is a **comprehensive peer-to-peer marketplace for Nigerian students**, combining:

- **Security**: Student verification (ID + Face)
- **Trust**: Reviews, ratings, and verified badges
- **Localization**: Naira currency, Nigerian banks, universities
- **Flexibility**: Three separate role systems (Admin, Student, Client)
- **Scalability**: Cloud-ready architecture with real-time messaging and payments

All features are **screen-by-screen documented** from onboarding through every dashboard, setting, and transaction. The platform is **70% UI complete** and requires **backend integration and student verification implementation** to reach production readiness.

---

**Document Created**: April 16, 2026  
**Last Updated**: As referenced above  
**Status**: Comprehensive Feature Specification Ready for Development
