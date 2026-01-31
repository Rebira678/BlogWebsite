# VillageVoice Blog

A modern, fast, and responsive blog website built with **Next.js 15** and **Tailwind CSS**. Designed for local news, community events, and political updates.

## ✨ Features

- 🎨 **Premium Modern Design** - Gradient effects, animations, and dark mode support
- 📝 **Blog with Categories** - Filter posts by Politics, Village News, and Local Events
- 🎥 **Video/Vlog Support** - Embed YouTube videos directly in posts
- 🖼️ **Image Support** - Add cover images to posts
- 🔐 **Secure Admin Panel** - Password-protected dashboard for content management
- 📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Rebira678/BlogWebsite.git

# Navigate to the project
cd BlogWebsite

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔐 Admin Panel

The admin panel allows you to **add, edit, and delete** blog posts.

### Access the Admin Dashboard

1. Go to: `http://localhost:3000/admin`
2. You'll be redirected to the login page
3. Enter the credentials:
   - **Username:** `admin`
   - **Password:** `password123`
4. Click "Sign in"

### Adding a New Post

1. Click the **"Add Post"** button
2. Fill in the form:
   - **Title** - The headline of your post
   - **Category** - Select Politics, Village News, or Local Events
   - **Author** - Your name
   - **Video URL** (optional) - YouTube link for vlogs
   - **Cover Image URL** (optional) - Image to display on the card
   - **Excerpt** - Short summary shown on the card
   - **Content** - Full article text
3. Click **"Save Post"**

### Editing a Post

1. In the Admin Dashboard, find the post you want to edit
2. Click the **✏️ (pencil) icon**
3. Make your changes
4. Click **"Save Post"**

### Deleting a Post

1. In the Admin Dashboard, find the post you want to delete
2. Click the **🗑️ (trash) icon**
3. The post will be removed immediately

---

## 📁 Project Structure

```
BlogWebsite/
├── app/
│   ├── admin/          # Admin dashboard pages
│   ├── blog/           # Blog listing and post pages
│   ├── login/          # Login page
│   ├── about/          # About page
│   ├── contact/        # Contact page
│   └── page.js         # Home page
├── components/         # Reusable React components
├── data/
│   └── posts.json      # Blog posts data (JSON file)
├── lib/
│   └── posts.js        # Post management functions
└── middleware.js       # Route protection
```

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy"

### Build for Production

```bash
npm run build
npm start
```

---

## ⚠️ Important Notes

- **Change the admin password** before deploying to production! Edit `app/actions.js` and change the credentials.
- Posts are stored in `data/posts.json` - back up this file regularly.
- For production, consider using environment variables for credentials.

---

## 📄 License

This project is open source and available under the MIT License.
