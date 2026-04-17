# PopX - Mobile Login App

A pixel-perfect, 4-screen mobile-responsive web app built with React, Tailwind CSS, and Lucide React.

## Features

- **Welcome Screen** - Landing page with create account and login options
- **Signup Screen** - Registration form with floating label inputs
- **Login Screen** - Sign in form with email and password
- **Account Settings** - Profile page with avatar and user info

## Tech Stack

- React 19
- Tailwind CSS 4
- Lucide React (icons)
- Vite (build tool)

## Design Specifications

- Mobile frame: 375px × 812px
- Primary Purple: `#6C3CF7`
- Secondary Lavender: `#CBC1FF`
- Background: `#F7F8F9`
- Font: Inter

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── FloatingLabelInput.jsx  # Reusable floating label input
│   └── RadioGroup.jsx          # Custom radio button group
├── screens/
│   ├── WelcomeScreen.jsx       # Landing page
│   ├── SignupScreen.jsx        # Registration form
│   ├── LoginScreen.jsx         # Login form
│   └── SettingsScreen.jsx      # Account settings
├── App.jsx                     # Main app with navigation
├── main.jsx                    # Entry point
└── index.css                   # Tailwind CSS styles
```
