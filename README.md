# مکہ الیکٹرک سٹور - Next.js Portfolio Website

A professional, handcrafted business portfolio website for "Makkah Electric Store & Repairing Center" built with Next.js, Tailwind CSS, MongoDB, and UploadThing.

## ✨ Features

- **Modern Design System**: Premium visual theme with custom Tailwind CSS configuration
- **Urdu Support**: Full RTL support with Jameel Noori Nastaliq font
- **Responsive Layout**: Mobile-first design that works on all devices
- **Portfolio Management**: Static pagination with server-side generation
- **Admin Panel**: Secure CRUD interface for portfolio management
- **Image Uploads**: UploadThing integration for secure image management
- **MongoDB Integration**: Persistent data storage with Mongoose
- **Static Site Generation**: Optimized performance with Next.js SSG
- **WhatsApp Integration**: Floating action button for direct messaging

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### Installation

```bash
cd "d:\Next JS\NEXT-First-App"
npm install
cp .env.example .env.local
# Edit .env.local with your configuration
npm run dev
```

Visit `http://localhost:3000`

## 🔑 Key Pages

- `/` - Home with hero section and services preview
- `/services` - Full services listing
- `/work/page/1` - Portfolio with pagination
- `/contact` - Contact form and information
- `/admin` - Admin login
- `/admin/dashboard` - Dashboard for portfolio management

## 🔐 Admin Access

1. Go to `http://localhost:3000/admin`
2. Enter the password (from `ADMIN_PASSWORD` in `.env.local`)
3. Manage portfolio items in the dashboard

## 📝 Configuration

Edit `site-config.json` to update:
- Shop name, owner, phone
- Services list
- Marketing text

## 🗄️ Database

MongoDB connection string should be in `MONGODB_URI` environment variable.

Works collection includes: title, description, imageUrl, date

## 📸 Images

Image URLs can be pasted directly into the admin dashboard. Configure allowed domains in `next.config.js`.

## 🎨 Design

- Forest Green primary color
- Crimson Red for CTAs
- Gold for accents
- Jameel Noori Nastaliq font for Urdu text
- RTL layout

## 🚢 Deployment

Deploy to Vercel or any Node.js hosting platform. Set all environment variables in your hosting provider.

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com)

---

**Built for Makkah Electric Store & Repairing Center**
