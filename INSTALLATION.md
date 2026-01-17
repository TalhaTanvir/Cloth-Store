# Installation Guide

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js installed (v14 or higher)
- ✅ npm or yarn package manager
- ✅ A code editor (VS Code recommended)
- ✅ A modern web browser

To check Node.js installation:
```bash
node --version
npm --version
```

## Step-by-Step Installation

### Step 1: Navigate to Project Directory
```bash
cd D:\Github\Cloth-Store
```

### Step 2: Install Dependencies
```bash
npm install
```

This command will install:
- React and ReactDOM
- Redux Toolkit and React Redux
- React Router DOM
- Tailwind CSS and dependencies
- React Icons
- All other required packages

Expected installation time: 2-5 minutes depending on internet speed

### Step 3: Start Development Server
```bash
npm start
```

This will:
- Compile the React application
- Start the development server
- Automatically open http://localhost:3000 in your browser
- Enable hot reloading for instant updates

### Step 4: Verify Installation

Once the server starts, you should see:
- ✅ Homepage with hero section
- ✅ Navigation header
- ✅ Category grid
- ✅ Featured products
- ✅ Footer

Try these actions:
1. Click "Shop Now" to view all products
2. Click on a product to see details
3. Add a product to cart
4. Open the cart (shopping bag icon)
5. Adjust quantities in cart
6. Test mobile responsive design (resize browser)

## Troubleshooting

### Issue: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org/

### Issue: Port 3000 already in use
**Solution:** Either:
- Stop the process using port 3000, OR
- Set a different port:
```bash
set PORT=3001 && npm start
```

### Issue: Dependencies installation fails
**Solution:** 
1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again

### Issue: Tailwind styles not loading
**Solution:**
1. Stop the server (Ctrl+C)
2. Run `npm start` again

## Build for Production

When you're ready to deploy:

### Step 1: Create Production Build
```bash
npm run build
```

This creates an optimized build in the `build` folder.

### Step 2: Test Production Build Locally
```bash
npm install -g serve
serve -s build
```

### Step 3: Deploy
Upload the contents of the `build` folder to your hosting service:
- **Vercel:** `vercel deploy`
- **Netlify:** Drag and drop the build folder
- **GitHub Pages:** Push build folder to gh-pages branch

## Development Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run build` | Create production build |
| `npm test` | Run tests |
| `npm run eject` | Eject from Create React App (⚠️ irreversible) |

## Recommended VS Code Extensions

For better development experience:
1. **ES7+ React/Redux/React-Native snippets**
2. **Tailwind CSS IntelliSense**
3. **ESLint**
4. **Prettier - Code formatter**
5. **Auto Rename Tag**

## Project Ready! 🎉

Your modern fashion e-commerce website is ready to use!

### What's Next?

1. **Customize Products:** Edit `src/data/products.js`
2. **Change Colors:** Modify `tailwind.config.js`
3. **Add Features:** Extend components in `src/components/`
4. **Connect Backend:** Replace mock data with API calls
5. **Deploy:** Build and deploy to your preferred hosting

## Need Help?

- 📖 Check README.md for full documentation
- 🚀 See QUICKSTART.md for quick reference
- 📊 Review PROJECT_SUMMARY.md for technical details
- 💡 All components have inline comments

Enjoy building your fashion store! ✨
