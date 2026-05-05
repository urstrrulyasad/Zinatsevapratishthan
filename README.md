# Zinat Janseva Pratisthan — Official Website

A modern, fully customizable website for **Zinat Janseva Pratisthan**, a registered NGO based in Latur, Maharashtra, India. The site features a visual drag-and-drop page builder, theme customization, multi-language support, and a fully editable donation page.

**Live Site:** [https://zinat-janseva.web.app](https://zinat-janseva.web.app)

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Firebase Configuration](#firebase-configuration)
- [Admin Panel](#admin-panel)
- [Page Builder (Block System)](#page-builder-block-system)
- [Theme Customization](#theme-customization)
- [Donation Page Configuration](#donation-page-configuration)
- [Editable Navbar & Footer](#editable-navbar--footer)
- [Multi-Language Support](#multi-language-support)
- [Firestore Data Model](#firestore-data-model)
- [Security Rules](#security-rules)
- [Scripts](#scripts)
- [License](#license)

---

## Features

| Feature | Description |
|---|---|
| **Visual Page Builder** | Drag-and-drop block editor with live preview, undo, publish |
| **11 Block Types** | Hero, Text, Image, Carousel, Services, Gallery, Testimonials, Team, Contact, Spacer, Custom Section |
| **Custom Sections** | Create unlimited custom sections with 5 layout options, custom colors, and image upload |
| **Singleton Guard** | Core blocks (Hero, Services, etc.) can only appear once; Custom sections are unlimited |
| **Theme Designer** | Live-preview theme editor — colors, fonts, border-radius, all persisted to Firestore |
| **Donation Page** | Fully editable from admin — UPI ID, QR code (upload or auto-generate), bank details, header text |
| **Image Upload** | Upload images to Firebase Storage or paste URLs; unused images auto-cleaned on publish |
| **Editable Navbar** | Nav link labels are editable from admin Site Settings |
| **Editable Footer** | Organization name, tagline, and copyright text editable from admin |
| **Google Translate** | Floating widget for 100+ language translation of all page content |
| **i18n Framework** | Built-in translation system with 40+ languages for UI labels |
| **Firebase Auth** | Admin panel protected by Firebase Authentication (Email/Password) |
| **Responsive Design** | Fully responsive across desktop, tablet, and mobile |
| **SEO Optimized** | Semantic HTML, proper heading hierarchy, meta tags |

---

## Tech Stack

| **Frontend** | React 19, Vite 7 |
| **Styling** | CSS Modules, CSS Custom Properties |
| **Routing** | React Router DOM v7 |
| **Backend** | Supabase (PostgreSQL, Auth, Storage) |
| **Hosting** | Vercel |
| **Drag & Drop** | @dnd-kit/core, @dnd-kit/sortable |
| **Icons** | Lucide React |
| **Translation** | Google Translate Widget + custom i18n context |
| **Fonts** | Google Fonts (Inter, Outfit, Roboto, Poppins, Montserrat, Lato, Open Sans, Nunito) |

---

## Project Structure

```
Zinatsevapratishthan/
├── index.html                          # Entry HTML (Google Translate widget, fonts)
├── package.json                        # Dependencies and scripts
├── vite.config.js                      # Vite configuration
├── supabase_schema.sql                 # Supabase PostgreSQL schema
├── eslint.config.js                    # ESLint configuration
│
├── public/
│   └── vite.svg                        # Favicon
│
└── src/
    ├── main.jsx                        # React entry point
    ├── App.jsx                         # Root component (routing, providers)
    ├── index.css                       # Global styles and CSS variables
    ├── supabase.js                     # Supabase initialization (auth, db, storage)
    │
    ├── context/
    │   ├── LanguageContext.jsx          # i18n state, translation function t()
    │   └── ThemeContext.jsx             # Theme state from Firestore, CSS variable injection
    │
    ├── i18n/
    │   └── translations.js             # 40+ language translations + LANGUAGES metadata
    │
    ├── components/
    │   ├── Navbar.jsx                  # Public navbar with editable labels
    │   ├── Navbar.module.css
    │   ├── Footer.jsx                  # Public footer with editable content
    │   ├── Footer.module.css
    │   ├── Hero.jsx                    # Static Hero fallback
    │   ├── Services.jsx                # Static Services fallback
    │   ├── Gallery.jsx                 # Static Gallery fallback
    │   ├── Testimonials.jsx            # Static Testimonials fallback
    │   ├── Team.jsx                    # Static Team fallback
    │   ├── Contact.jsx                 # Static Contact fallback
    │   │
    │   ├── admin/
    │   │   ├── AdminLayout.jsx         # Admin sidebar layout
    │   │   ├── AdminLayout.module.css
    │   │   ├── ImageUploadOverlay.jsx  # Reusable image upload modal
    │   │   ├── ImageUploadOverlay.module.css
    │   │   ├── EditorModal.jsx         # Generic editor modal
    │   │   └── EditorModal.module.css
    │   │
    │   └── blocks/                     # Block components for the page builder
    │       ├── Blocks.module.css       # Shared block styles
    │       ├── HeroBlock.jsx           # Hero with carousel support
    │       ├── TextBlock.jsx           # Rich text section
    │       ├── ImageBlock.jsx          # Single image with caption
    │       ├── CarouselBlock.jsx       # Image carousel
    │       ├── ServicesBlock.jsx       # Services grid
    │       ├── GalleryBlock.jsx        # Photo gallery grid
    │       ├── TestimonialsBlock.jsx   # Testimonial slider
    │       ├── TeamBlock.jsx           # Team member cards
    │       ├── ContactBlock.jsx        # Contact info + form
    │       ├── SpacerBlock.jsx         # Adjustable spacer
    │       └── CustomBlock.jsx         # User-defined custom section
    │
    └── pages/
        ├── Home.jsx                    # Home page (dynamic or static fallback)
        ├── DynamicPage.jsx             # Renders blocks from Firestore
        ├── Donation.jsx                # Donation page (Firestore-driven)
        ├── Donation.module.css
        ├── ServiceDetails.jsx          # Service detail page
        ├── ServiceDetails.module.css
        │
        └── admin/
            ├── Login.jsx               # Admin login page
            ├── Login.module.css
            ├── Dashboard.jsx           # Admin dashboard
            ├── Dashboard.module.css
            ├── PageEditor.jsx          # Visual page builder
            ├── PageEditor.module.css
            ├── ThemeDesigner.jsx       # Theme customizer
            ├── ThemeDesigner.module.css
            ├── DonateConfig.jsx        # Donation page settings
            └── DonateConfig.module.css
```

---

## Getting Started

### Prerequisites

- **Node.js** v18+ and **npm** v9+
- A **Firebase project** with Firestore, Authentication, Storage, and Hosting enabled
- **Firebase CLI** installed globally: `npm install -g firebase-tools`

### Installation

```bash
# Clone the repository
git clone https://github.com/urstrrulyasad/Zinatsevapratishthan.git
cd Zinatsevapratishthan

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## Firebase Configuration

The Firebase config is located in `src/firebase.js`. It initializes:
- **Firebase App** — core Firebase SDK
- **Firestore** (`db`) — database for pages, settings, theme
- **Auth** (`auth`) — admin authentication
- **Storage** (`storage`) — image uploads

### Firebase Services Used

| Service | Purpose |
|---|---|
| **Firestore** | Stores page blocks, site settings, theme config, donation config |
| **Authentication** | Email/Password auth for admin access |
| **Storage** | Stores uploaded images (QR codes, block images, team photos) |
| **Hosting** | Serves the production build at zinat-janseva.web.app |

---

## Admin Panel

Access the admin panel at `/admin/login`. After authentication, the sidebar provides:

| Menu Item | Route | Purpose |
|---|---|---|
| 📊 Dashboard | `/admin/dashboard` | Overview and quick stats |
| 🎨 Page Editor | `/admin/editor` | Visual drag-and-drop page builder |
| 🖌️ Theme Designer | `/admin/theme` | Customize colors, fonts, border-radius |
| 💳 Donate Page | `/admin/donate-config` | Edit donation page content and payment details |

### Site Settings (⚙️ in Page Editor)

The gear icon in the Page Editor toolbar opens the **Global Site Settings** modal:

- **🔗 Navbar Donate Button** — button text and link
- **🧭 Navbar Link Labels** — customize what each nav link says (Home, Services, etc.)
- **📝 Footer Content** — organization name, mission tagline, copyright text

---

## Page Builder (Block System)

The page builder uses a **block-based architecture** where each section of the page is a draggable, editable block.

### Available Block Types

| Block | Type Key | Singleton? | Description |
|---|---|---|---|
| Hero Banner | `hero` | ✅ Yes | Full-width hero with background image/carousel |
| Text Section | `text` | ❌ No | Heading + body text |
| Single Image | `image` | ❌ No | Image with caption |
| Image Carousel | `imageCarousel` | ❌ No | Slideshow of images |
| Services Grid | `services` | ✅ Yes | Grid of service cards |
| Photo Gallery | `gallery` | ✅ Yes | Masonry-style photo grid |
| Testimonials | `testimonials` | ✅ Yes | Testimonial slider with ratings |
| Team Members | `team` | ✅ Yes | Team member cards |
| Contact | `contact` | ✅ Yes | Contact info + form |
| Spacer | `spacer` | ❌ No | Adjustable vertical spacing |
| ✨ Custom Section | `custom` | ❌ No | Fully customizable section |

### Custom Sections

Custom sections support **5 layout options**:
1. **Text Only** — simple text content
2. **Text + Image (Right)** — two-column, text left, image right
3. **Image + Text (Right)** — two-column, image left, text right
4. **Centered Content** — centered text block
5. **Full Image Background** — text over a full-bleed background image

Each custom section has:
- Editable **title** and **content**
- Configurable **background color** and **text color** via color pickers
- **Image upload** for layouts that include images

### How It Works

1. **Add blocks** from the left palette
2. **Edit content** inline (click on text to edit)
3. **Drag to reorder** using the grip handle
4. **Duplicate or delete** via block toolbar
5. **Publish** to save to Firestore — live site updates instantly
6. **Undo** with the undo button (history stack)

---

## Theme Customization

The **Theme Designer** (`/admin/theme`) allows customizing:

| Property | Description |
|---|---|
| Primary Color | Main brand color (headers, accents) |
| Accent Color | Secondary highlight color (buttons, links) |
| Background Color | Page background |
| Text Color | Default body text color |
| Heading Font | Font family for all headings |
| Body Font | Font family for body text |
| Border Radius | Global corner roundness |

All theme values are stored in Firestore (`settings/theme`) and applied in real-time via CSS custom properties through `ThemeContext.jsx`.

---

## Donation Page Configuration

The **Donate Config** page (`/admin/donate-config`) provides a dedicated interface to edit:

| Field | Description |
|---|---|
| Page Title | Main heading on the donation page |
| Page Subtitle | Description text below the heading |
| UPI ID | UPI payment address |
| QR Code Image | Upload a custom QR image or auto-generate from UPI ID |
| Account Name | Bank account holder name |
| Bank Name | Name of the bank |
| Account Number | Bank account number |
| IFSC Code | Bank IFSC code |
| Branch | Bank branch name |
| Trust/Tax Banner | Trust banner text (tax exemption info) |

Data is stored in `settings/global.donationPage` in Firestore.

---

## Editable Navbar & Footer

### Navbar Labels

Each navigation link label can be customized via **Site Settings** in the Page Editor. Custom labels override the default i18n translations.

Stored in `settings/global.navLabels`:
```json
{
  "home": "Home",
  "services": "Our Services",
  "gallery": "Photos",
  "testimonials": "Reviews",
  "team": "Our Team",
  "contact": "Get in Touch"
}
```

### Footer Content

Footer text is also editable via Site Settings:
```json
{
  "orgName": "Zinat Janseva Pratisthan",
  "tagline": "Empowering rural communities...",
  "copyright": "© 2025 Zinat Janseva Pratisthan. All rights reserved."
}
```

---

## Multi-Language Support

### Google Translate Widget

A floating Google Translate widget (bottom-right corner) provides **100+ language** translation of all page content. No configuration needed — it translates the entire DOM.

### Built-in i18n System

For UI labels that need precise control, the app includes a custom i18n framework:
- **`translations.js`** — 40+ languages with native script names
- **`LanguageContext.jsx`** — provides `t(key)` function and `lang`/`setLang` state
- Language preference is persisted in `localStorage`

---

## Firestore Data Model

```
firestore/
├── pages/
│   └── home                     # Page blocks array + updatedAt timestamp
│       └── blocks: [
│           { id, type, data }   # Each block with its configuration
│       ]
│
└── settings/
    ├── global                   # Site-wide settings
    │   ├── donate: { text, link }
    │   ├── navLabels: { home, services, gallery, ... }
    │   ├── footer: { orgName, tagline, copyright }
    │   └── donationPage: { upiId, accountName, bankName, ... }
    │
    └── theme                    # Theme configuration
        ├── primaryColor
        ├── accentColor
        ├── bgColor
        ├── textColor
        ├── headingFont
        ├── bodyFont
        └── borderRadius
```

---

## Security Rules

Firestore security rules (`firestore.rules`):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public read access for pages and settings
    match /pages/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /settings/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

- **Public users** can read pages and settings (needed for the live site)
- **Only authenticated admins** can write/update data

---

### Storage Security Rules (`storage.rules`)

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

- **Public read access** for everyone (images are visible on the site).
- **Authenticated write access** for admins (only logged-in users can upload).

---

## Scripts

| Script | Command | Description |
|---|---|---|
| Dev Server | `npm run dev` | Start Vite dev server on port 5173 |
| Build | `npm run build` | Create production build in `dist/` |
| Preview | `npm run preview` | Preview production build locally |
| Lint | `npm run lint` | Run ESLint |
| Deploy | `firebase deploy` | Deploy to Firebase Hosting + Firestore rules |

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

**Built with ❤️ for Zinat Janseva Pratisthan, Latur**
