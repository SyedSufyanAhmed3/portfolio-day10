# Web Development Internship — Day 10

Premium contact page with a validated form, social link cards, an embedded map, and rich contact info — built with a dark blue + purple glassmorphism design system.

## 🎯 Overview

This project is the Day 10 submission for a Web Development Internship. It delivers a complete, professional contact experience: hero intro, validated contact form, social links, contact info cards, and an embedded map.

## 📁 Project Structure

```
portfolio-day10/
├── index.html          # Semantic HTML5 markup for the full contact page
├── style.css           # Organized, token-driven stylesheet
├── script.js           # Vanilla JS — validation, animations & interactions
├── README.md           # This file
└── assets/
    ├── icons/           # Reserved for custom icon assets
    └── images/          # Reserved for custom image assets
```

## ✨ Features

### Hero / Intro
- Animated typewriter effect cycling through roles ("Frontend Developer", "UI/UX Enthusiast", etc.)
- Introduction paragraph and scroll cue

### Contact Form
- Fields: Full Name, Email, Phone, Subject, Message — each with a Font Awesome icon and floating label
- Real-time validation with inline error messages:
  - Name — required, minimum 3 characters
  - Email — required, valid email format
  - Phone — required, digits only, 10–15 digits (non-digits stripped live)
  - Subject — required
  - Message — required, minimum 20 characters, with a live character counter
- Animated submit button with a loading spinner, disabled while "sending"
- Success toast notification after submission; form resets automatically

### Social Links
- Premium cards for GitHub, LinkedIn, Facebook, Instagram, Twitter/X, Email, Phone, and Location
- Gradient border reveal, glow, icon pop, and lift animation on hover; press animation on click

### Contact Info Cards
- Email, Phone, Location, Availability, and Response Time — each in its own glass card

### Map
- Embedded Google Map (placeholder location: Karachi, Pakistan) inside a glass frame, tinted to match the dark theme

### Extra UI/UX
- Loading screen on page load
- Custom cursor (dot + lagging ring) that reacts to interactive elements — desktop only
- Animated background blobs, drifting particles, and a subtle grid overlay
- Scroll-reveal fade-up animations throughout
- Button ripple effect on click
- Back-to-top button
- Fully responsive: desktop, laptop, tablet, and mobile
- Respects `prefers-reduced-motion`

## 🛠️ Tech Stack

- HTML5 (semantic elements)
- CSS3 (custom properties, Grid, Flexbox, keyframe animations, glassmorphism)
- Vanilla JavaScript (ES6+, no frameworks or libraries)
- Font Awesome CDN
- Google Fonts CDN (Poppins)

No Bootstrap. No Tailwind. No React. No build tools required.

## 🚀 Getting Started

1. Download or clone this folder.
2. Update the placeholder email, phone, and social links in `index.html` with your real details.
3. Replace the map query in the iframe `src` (`?q=Karachi,Pakistan`) with your own location.
4. Open `index.html` directly in a browser, or serve it with any static server.

```bash
# Optional: serve locally
npx serve .
```

## ✅ Validation Rules Reference

| Field   | Rule |
|---------|------|
| Name    | Required, minimum 3 characters |
| Email   | Required, must match a valid email pattern |
| Phone   | Required, digits only, 10–15 digits |
| Subject | Required |
| Message | Required, minimum 20 characters |

Submission is blocked until every field passes validation; the first invalid field is auto-focused for the user.

## 📱 Responsive Breakpoints

| Breakpoint | Width       | Behavior                                       |
|------------|-------------|--------------------------------------------------|
| Desktop    | > 1024px    | Two-column contact grid, full-size hero            |
| Tablet     | ≤ 1024px    | Contact grid stacks, info column moves above form  |
| Mobile     | ≤ 768px     | Hamburger nav, 2-column social grid, shorter map   |
| Small      | ≤ 420px     | Compact spacing, single-column adjustments         |

## ✏️ Customization Notes

- All colors, spacing, radii, and motion timings live as CSS custom properties in `:root` at the top of `style.css`.
- Social card accent colors are set per-card via the inline `--s-accent` CSS variable in `index.html`.
- The custom cursor and particle effects automatically disable on touch devices for usability.

---
Built with care for internship submission — Day 10.
