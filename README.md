# 🎓 EduLux - Premium Teacher Module Web Application

A sophisticated, luxury-designed web application for teachers to manage classroom bookings, track analytics, and organize their teaching activities with premium user experience.

![EduLux Preview](https://img.shields.io/badge/Status-Live-brightgreen) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)

## 🚀 Live Demo
🌐 **[View Live Demo](https://someshgcu.github.io/teacher-model/)**

A premium, enterprise-level Teacher Module web application built with HTML5, CSS3, Bootstrap 5, and vanilla JavaScript. Features stunning animations, luxury aesthetics, and comprehensive responsive design.

## 🎨 Color Palette

- **Isabelline (#F9F3EF)**: Headers, navigation, primary sections
- **Dun (#D2C1B6)**: Body content, cards, main layouts
- **Indigo Dye (#1B3C53)**: Footers, buttons, interactive elements

## 📱 Responsive Breakpoints

- **Mobile (xs)**: < 576px - Single column, touch-optimized
- **Tablet (sm)**: 576px - 768px - Two-column layouts
- **Tablet Landscape (md)**: 768px - 992px - Three-column grids
- **Laptop (lg)**: 992px - 1200px - Full desktop layout
- **Desktop (xl)**: 1200px - 1400px - Optimal spacing
- **Ultra-wide (xxl)**: > 1400px - Maximum content width

## 🚀 Features

### 1. Teacher Login/Signup Page
- Split-screen luxury design with glassmorphism
- Bootstrap floating labels
- Social login integration (Google, Microsoft)
- Form validation with custom styling
- Responsive mobile-first design

### 2. Teacher Dashboard
- Fixed-top responsive navbar
- Collapsible offcanvas sidebar
- Animated statistics cards with counters
- Responsive booking history table
- Bootstrap grid layout (col-sm-6 col-lg-4 col-xl-3)

### 3. Classroom Booking Form
- Multi-step form with progress indicator
- Bootstrap nav-pills for step navigation
- Responsive room selection cards
- Date/time pickers with validation
- Form persistence and summary view

### 4. Booking Confirmation Page
- Success animation with check icon
- QR code generation for quick access
- Booking details summary
- Publish toggle switch
- Share functionality (WhatsApp, Email, Link)
- Print-friendly layout

## 📁 File Structure

```
teacher-module/
├── index.html                 # Login/Signup page
├── dashboard.html             # Teacher dashboard
├── booking.html               # Classroom booking form
├── confirmation.html          # Booking confirmation
├── css/
│   ├── main.css              # Main styles + Bootstrap overrides
│   ├── animations.css        # Animation definitions
│   └── responsive.css        # Additional responsive utilities
├── js/
│   ├── auth.js               # Authentication handling
│   ├── app.js                # Main application logic
│   ├── booking.js            # Booking functionality
│   └── animations.js         # Animation controllers
└── assets/
    ├── images/               # Optimized images
    └── icons/                # SVG icons and graphics
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Custom properties, flexbox, grid, animations
- **Bootstrap 5.3.2**: Responsive framework and components
- **JavaScript ES6+**: Vanilla JS with modern features
- **Font Awesome 6.4.0**: Icon library
- **LocalStorage**: Client-side data persistence

## 🎯 Bootstrap 5 Components Used

- Grid System (container-fluid, row, col-*)
- Navigation (navbar, nav-pills, breadcrumb)
- Cards (card, card-header, card-body, card-footer)
- Forms (form-control, form-select, form-floating)
- Buttons (btn, btn-primary, btn-outline)
- Modals (modal, modal-dialog)
- Alerts (alert components)
- Tables (table-responsive, table-striped)
- Offcanvas (sidebar navigation)
- Dropdowns (dropdown menus)

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Open index.html** in a modern web browser
3. **No build process required** - pure HTML/CSS/JS

### Development Server (Optional)

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000`

## 📱 Testing Responsive Design

### Browser DevTools
1. Open Chrome/Firefox DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test different device presets

### Recommended Test Devices
- iPhone SE (375px)
- iPhone 12 Pro (390px)
- iPad (768px)
- iPad Pro (1024px)
- Desktop (1920px)

## ✨ Key Features Implementation

### Animations
- Fade in/out effects
- Slide animations
- Counter animations
- Pulse effects
- Hover transitions
- Loading states

### Form Validation
- Bootstrap validation classes
- Custom error messages
- Real-time validation
- Required field checks

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly buttons (44px minimum)
- Responsive images
- Adaptive typography

### Accessibility
- ARIA labels
- Semantic HTML
- Keyboard navigation
- Screen reader support
- High contrast support

## 🎨 Customization

### Colors
Edit CSS custom properties in `css/main.css`:
```css
:root {
    --isabelline: #F9F3EF;
    --dun: #D2C1B6;
    --indigo-dye: #1B3C53;
}
```

### Animations
Modify animation timings in `css/animations.css`:
```css
.fade-in {
    animation: fadeIn 0.8s ease-in;
}
```

### Bootstrap Overrides
Customize Bootstrap components in `css/main.css`:
```css
.btn-luxury {
    background: linear-gradient(135deg, var(--indigo-dye) 0%, #2a5a7a 100%);
}
```

## 📊 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Security Features

- Client-side form validation
- XSS prevention (no innerHTML with user input)
- CSRF token ready (for backend integration)
- Secure password handling (ready for hashing)

## 🚀 Performance Optimizations

- Lazy loading animations
- Debounced search functions
- Optimized CSS selectors
- Minimal JavaScript dependencies
- CDN-hosted libraries

## 📝 Future Enhancements

- [ ] Backend API integration
- [ ] Real-time notifications
- [ ] Calendar view for bookings
- [ ] Advanced filtering and search
- [ ] Export to PDF functionality
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Progressive Web App (PWA)

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

Created with ❤️ by Amazon Q Developer

## 🙏 Acknowledgments

- Bootstrap 5 Framework
- Font Awesome Icons
- Unsplash for hero images
- QR Server API for QR code generation

---

**Note**: This is a frontend-only application. For production use, integrate with a backend API for authentication, data persistence, and security.
