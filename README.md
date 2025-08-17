# Zupne Cuts - Premium Barbershop Website

A modern, responsive website for Zupne Cuts barbershop in Medvode, Slovenia.

## Features

- **Responsive Design**: Mobile-first approach with beautiful UI
- **Online Booking**: Integrated Calendly booking system
- **Customer Reviews**: Review management system with Supabase
- **User Authentication**: Secure login/signup with Supabase Auth
- **SEO Optimized**: Complete SEO setup with structured data
- **Dark Theme**: Modern dark design with amber accents

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Backend**: Supabase (Database + Auth)
- **Booking**: Calendly Integration
- **Icons**: Lucide React

## Deployment to Netlify

### Option 1: GitHub Integration (Recommended)

1. Push this code to a GitHub repository
2. Connect your Netlify account to GitHub
3. Create a new site from your repository
4. Netlify will automatically detect the build settings from `netlify.toml`

### Option 2: Manual Deployment

1. Build the project locally:
   ```bash
   npm install
   npm run build
   ```

2. Upload the `dist` folder to Netlify

### Environment Variables

Make sure to set these environment variables in your Netlify dashboard:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Build Settings

If not using the `netlify.toml` file, use these build settings:

- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Node version**: 18

## Local Development

1. Clone the repository
2. Install dependencies: `npm install`
3. Create `.env` file with Supabase credentials
4. Start development server: `npm run dev`

## SEO Features

- Complete meta tags and Open Graph data
- Structured data (Schema.org) for local business
- XML sitemap and robots.txt
- Optimized for local search (Medvode, Slovenia)
- Social media integration

## Contact

- **Phone**: 070 777 990
- **Address**: Sora 33a, 1215 Medvode, Slovenia
- **Instagram**: @zupnecuts
- **TikTok**: @byzupnecuts