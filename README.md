# Intelligence Educational Academy - Website

This is a pure frontend, static website built with React, Vite, and Tailwind CSS. It is designed to be easily manageable by non-technical staff without the need for a backend or CMS.

## How to Update Website Data

All dynamic content on the website is powered by static data files located in the `src/data/` folder. To update the website, simply edit these files and deploy the updated code.

### 1. General Site Info & Stats (`src/data/siteInfo.js`)
Edit this file to update the academy's phone number, address, social links, or the numbers in the "By the Numbers" statistics section.
- **Stats**: You can safely include strings like `"99%"` or `"20+"`; the counting animation will parse the numbers automatically and preserve your symbols.

### 2. Courses & Academics (`src/data/courses.js`)
Edit this file to add, remove, or modify the classes and subjects offered by the academy. 
- You can change the `name` and `description`.
- The `iconName` corresponds to [Lucide React](https://lucide.dev/icons) icons (e.g., `book-open`, `monitor`, `globe`).

### 3. Events & Activities (`src/data/events.js`)
Edit this file to update the "Happenings" feed and the photo gallery.
- **Categories**: Must be exactly `"workshop"`, `"activity"`, or `"result"`.
- **Images**: Ensure you use high-quality URLs (e.g., from Unsplash, or absolute paths if you add them to the `src/assets` folder).

### 4. Board Results (`src/data/results.js`)
Edit this file to add new board results.
- Create a new object for each year/board.
- The `topPositions` array drives the medal-style cards. Ensure positions are ranked 1, 2, 3, etc., so the system assigns the correct gold/silver/bronze badges automatically.

## Deployment Instructions

To deploy this project to a static host (like Vercel, Netlify, or GitHub Pages):

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Build the Project**:
   ```bash
   npm run build
   ```

3. **Deploy**:
   Upload the generated `dist/` folder to your hosting provider.

## Forms & Contact
The contact form uses [Web3Forms](https://web3forms.com/) for client-side form submission.
- **Action Required**: Before going live, you must replace the placeholder access key `"YOUR_WEB3FORMS_ACCESS_KEY_HERE"` in `src/sections/Contact.jsx` with a real access key obtained by registering your email at Web3Forms.
