# LegalKart - Legal Consultation Platform

A modern React-based platform connecting users with qualified lawyers for legal consultation services. This frontend application provides a comprehensive solution for legal consultation booking with features similar to LegalKart.

## Features

### For Users

- **User Registration & Authentication**: Sign up as a client with email verification
- **Category Selection**: Browse legal categories (Criminal, Civil, Corporate, Family, etc.)
- **Lawyer Discovery**: Find and filter lawyers by specialization, rating, and availability
- **Consultation Booking**: Book regular or instant consultations with transparent pricing
- **User Dashboard**: Track consultations, view history, and manage profile
- **Real-time Availability**: See lawyer availability and instant consultation options

### For Lawyers

- **Lawyer Registration**: Sign up with bar number verification and specialization
- **Profile Management**: Manage profile, pricing, and availability
- **Consultation Management**: View upcoming and completed consultations
- **Client Communication**: Message clients and manage conversations
- **Earnings Tracking**: Monitor consultation fees and earnings

### Key Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI/UX**: Clean, professional interface with smooth animations
- **Category-based Search**: Easy navigation through legal specializations
- **Flexible Pricing**: Regular and instant consultation options with transparent pricing
- **Rating & Reviews**: Client feedback system for lawyer credibility
- **Multi-language Support**: Support for multiple languages
- **Secure Authentication**: User and lawyer authentication with role-based access

## Technology Stack

- **Frontend**: React 18.2.0
- **Routing**: React Router DOM 6.8.0
- **Styling**: CSS3 with modern features (Grid, Flexbox, CSS Variables)
- **Icons**: Font Awesome 6.0.0
- **Fonts**: Inter (Google Fonts)
- **Build Tool**: Create React App

## Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd legal-consultation-platform
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.js       # Navigation header
│   ├── Header.css
│   ├── Footer.js       # Site footer
│   └── Footer.css
├── pages/              # Main application pages
│   ├── LandingPage.js  # Homepage
│   ├── Login.js        # User/ Lawyer login
│   ├── Signup.js       # User/ Lawyer registration
│   ├── UserDashboard.js # Client dashboard
│   ├── LawyerDashboard.js # Lawyer dashboard
│   ├── CategorySelection.js # Legal categories
│   ├── LawyerListing.js # Lawyer search results
│   ├── LawyerProfile.js # Individual lawyer profile
│   ├── ConsultationBooking.js # Booking flow
│   └── Auth.css        # Authentication styles
├── App.js              # Main application component
├── App.css             # Global application styles
├── index.js            # Application entry point
└── index.css           # Global styles and utilities
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (not recommended)

## Key Pages & Routes

- `/` - Landing page with features and call-to-action
- `/login` - User and lawyer login
- `/signup` - User and lawyer registration
- `/categories` - Legal category selection
- `/lawyers/:category` - Lawyers in specific category
- `/lawyer/:id` - Individual lawyer profile
- `/book-consultation/:lawyerId` - Consultation booking flow
- `/user-dashboard` - Client dashboard
- `/lawyer-dashboard` - Lawyer dashboard

## Features Overview

### Landing Page

- Hero section with clear value proposition
- Feature highlights with icons
- Statistics and testimonials
- Call-to-action buttons

### Authentication

- Role-based registration (User/Lawyer)
- Form validation and error handling
- Lawyer-specific fields (bar number, specialization)
- Responsive design

### Category Selection

- 9 legal categories with descriptions
- Lawyer count and average pricing
- Visual category cards with icons
- Help section for guidance

### Lawyer Listing

- Filter and sort options
- Detailed lawyer cards with ratings
- Pricing information (regular/instant)
- Availability status

### Lawyer Profile

- Comprehensive lawyer information
- Client reviews and ratings
- Availability schedule
- Direct booking option

### Consultation Booking

- 3-step booking process
- Regular vs instant consultation options
- Flexible pricing with add-ons
- Date/time selection
- Problem description form

### User Dashboard

- Quick action cards
- Consultation history
- Statistics overview
- Popular categories

### Lawyer Dashboard

- Consultation management
- Client messages
- Earnings tracking
- Profile settings

## Design Features

- **Modern Color Scheme**: Professional blue and purple gradients
- **Responsive Grid Layouts**: CSS Grid and Flexbox for optimal layouts
- **Smooth Animations**: Hover effects and transitions
- **Card-based Design**: Clean, organized information display
- **Icon Integration**: Font Awesome icons throughout
- **Typography**: Inter font for readability
- **Mobile-first**: Responsive design for all screen sizes

## Future Enhancements

- Backend API integration
- Real-time chat functionality
- Payment gateway integration
- Document sharing capabilities
- Video call integration
- Push notifications
- Advanced search filters
- Lawyer verification system
- Client review system
- Analytics dashboard

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact the development team or create an issue in the repository.
