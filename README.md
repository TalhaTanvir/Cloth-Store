# Cloth Store - Modern Fashion E-commerce Website

A beautiful, modern, and fully responsive fashion e-commerce website built with React, Tailwind CSS, and Redux Toolkit. **Optimized for fast performance with lazy loading and code splitting.**

## ✨ Features

- 🎨 **Modern Design** - Clean, elegant UI inspired by fashion design principles
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop devices  
- ⚡ **Fast Performance** - Lazy loading, code splitting, and optimized images
- 🛒 **Shopping Cart** - Full cart functionality with Redux Toolkit state management
- 🔍 **Product Filtering** - Filter by category, price range, and sort options
- 💳 **Product Details** - Comprehensive product pages with size and color selection
- 📄 **Complete Pages** - Home, Shop, Product Details, About, Contact, FAQ
- 🎯 **Smooth UX** - Intuitive navigation and seamless user experience
- 🖼️ **Optimized Images** - Lazy loading with placeholders for better performance

## 🛠️ Tech Stack

- **Frontend Framework:** React.js 18.2
- **Styling:** Tailwind CSS 3.4
- **State Management:** Redux Toolkit 2.0
- **Routing:** React Router DOM 6.21
- **Icons:** React Icons 5.0
- **Language:** JavaScript (ES6+)

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup Instructions

1. **Clone or navigate to the repository:**
```bash
cd Cloth-Store
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

4. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

The app will automatically reload when you make changes to the code.

## 🏗️ Project Structure

```
cloth-store/
├── public/
│   ├── index.html          # HTML template
│   └── manifest.json       # PWA manifest
├── src/
│   ├── components/         # Reusable components
│   │   ├── Header.js       # Navigation header with mobile menu
│   │   ├── Footer.js       # Footer with links and newsletter
│   │   ├── Cart.js         # Shopping cart sidebar
│   │   ├── Hero.js         # Hero section with CTA
│   │   ├── Categories.js   # Category grid
│   │   ├── FeaturedProducts.js  # Featured products section
│   │   └── ProductCard.js  # Product card component
│   ├── pages/              # Page components
│   │   ├── Home.js         # Home page
│   │   ├── Shop.js         # Shop/catalog page with filters
│   │   └── ProductDetail.js # Product detail page
│   ├── store/              # Redux store
│   │   ├── index.js        # Store configuration
│   │   ├── cartSlice.js    # Cart state management
│   │   └── uiSlice.js      # UI state (cart open/close)
│   ├── data/
│   │   └── products.js     # Product data and categories
│   ├── App.js              # Main app component with routes
│   ├── index.js            # App entry point
│   └── index.css           # Global styles and Tailwind imports
├── package.json
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
└── README.md
```

## 🎨 Design Features

### Responsive Design
- **Mobile First:** Optimized for mobile devices with breakpoints at:
  - `sm`: 640px (Small tablets)
  - `md`: 768px (Tablets)
  - `lg`: 1024px (Laptops)
  - `xl`: 1280px (Desktops)

### Color Scheme
- **Primary:** Black (#000000) - Main brand color
- **Secondary:** White/Light Gray (#f5f5f5) - Background colors
- **Accent:** Brown (#8b7355) - Highlights and CTAs

### Typography
- **Headings:** Playfair Display (Serif)
- **Body:** Inter (Sans-serif)

## 🚀 Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`
Builds the app for production to the `build` folder. The build is optimized for best performance.

### `npm test`
Launches the test runner in interactive watch mode.

## 📱 Pages

### Home Page
- Hero section with featured imagery
- Category grid for easy navigation
- Featured products showcase
- Newsletter subscription
- Feature highlights (shipping, returns, security)

### Shop Page
- Complete product catalog
- Filter by category
- Filter by price range
- Sort options (featured, price, name)
- Responsive grid layout

### Product Detail Page
- Large product images with thumbnails
- Size and color selection
- Quantity selector
- Add to cart functionality
- Product details tabs (description, details, reviews)
- Related products

### About Us Page
- Company story and mission
- Core values
- Team member profiles
- Statistics and achievements
- Call-to-action sections

### Contact Us Page
- Contact form with validation
- Company contact information
- Google Maps integration
- Social media links
- Business hours

### FAQ Page
- Organized by categories
- Expandable Q&A sections
- Search functionality
- Quick links to resources
- Customer service information

## 🛒 Shopping Cart Features

- Add/remove items
- Quantity adjustment
- Size selection
- Real-time price calculation
- Smooth slide-in animation
- Persist cart state with Redux

## 🎯 Key Components

### Header
- Responsive navigation
- Mobile hamburger menu
- Search functionality
- Cart icon with item count
- User account and wishlist icons

### Footer
- Brand information
- Quick links
- Customer service links
- Newsletter signup
- Social media links

### Product Card
- Hover effects with action buttons
- Quick add to cart
- Quick view
- Add to wishlist
- Size selection
- Color indicators

## 🔄 State Management

The app uses Redux Toolkit for state management:

- **Cart State:** Manages shopping cart items, quantities, and totals
- **UI State:** Controls cart sidebar visibility

## 🌐 API Integration Ready

The project is structured to easily integrate with a backend API:
- Product data is centralized in `src/data/products.js`
- Replace with API calls to your backend
- Redux Toolkit supports async thunks for API calls

## 📈 Future Enhancements

- [ ] User authentication
- [ ] Wishlist functionality
- [ ] Product search
- [ ] Product reviews system
- [ ] Checkout process
- [ ] Payment integration
- [ ] Order history
- [ ] Backend API integration
- [ ] Product filtering by multiple attributes

## 🤝 Contributing

Feel free to fork this project and submit pull requests. For major changes, please open an issue first to discuss what you would like to change.

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👏 Credits

- Design inspired by modern fashion e-commerce websites
- Images from [Unsplash](https://unsplash.com)
- Icons from [React Icons](https://react-icons.github.io/react-icons/)

## 📞 Support

For issues or questions, please open an issue in the repository.

---

Made with ❤️ using React and Tailwind CSS
