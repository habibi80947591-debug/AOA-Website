# Afghanistan Online Academy (AOA)

A bilingual (English / Dari) React + Vite website for Afghanistan Online Academy, styled with Tailwind CSS and animated with Framer Motion.

## Website features
- Official AOA logo and orange/navy visual identity.
- Homepage slideshow using the academy's supplied anniversary and community photographs.
- English and Dari language switching, including right-to-left layout for Dari.
- Light and dark themes with saved preferences and correct initial theme loading.
- Responsive mobile navigation with visible controls in both themes.
- About page, founder and volunteer-team information, WhatsApp community channels, Instagram, and Winter Classes invitation.
- Mobile overflow safeguards and consistent page backgrounds.

## Run locally
Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Extract this ZIP and open the `Afghanistan-Online-Academy` folder.
2. Push the project files to your GitHub repository.
3. Import the repository into Vercel.
4. Select **Vite** as the framework preset.
5. Set the build command to `npm run build` and output directory to `dist`.
6. Deploy.

No environment variables or backend are required for this static website.

## Brand assets
- `public/images/aoa-logo.jpg`: official AOA logo.
- `public/images/aoa-photo-cake.jpg` and `public/images/aoa-photo-meeting.jpg`: academy photographs used in the homepage slideshow and About page.
