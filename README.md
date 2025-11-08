# 🛒 Grocery Store - HTML/CSS/JavaScript Project

A beautiful, fully functional grocery store management system built with pure HTML, CSS, and JavaScript. Features CRUD operations, user authentication, and role-based access control.

## ✨ Features

- ✅ **User Authentication** - Login and Registration system
- ✅ **Role-Based Access** - Admin and User roles with different permissions
- ✅ **CRUD Operations** - Create, Read, Update, Delete products
- ✅ **Beautiful UI** - Modern, responsive design with animations
- ✅ **Search & Filter** - Search products and filter by category
- ✅ **Local Storage** - Data persistence using browser localStorage
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile

## 🎨 UI Features

- Modern gradient design
- Smooth animations and transitions
- Card-based product layout
- Modal forms for adding/editing products
- Responsive grid layout
- Beautiful color scheme

## 🚀 How to Run

### Simple Method (Recommended)

1. **Open `index.html` in your web browser**
   - Double-click the file, or
   - Right-click → Open with → Your browser

2. **That's it!** The application will work immediately.

### No Installation Required!

- No Node.js needed
- No npm install
- No server setup
- Just open the HTML file in your browser!

## 👤 Default Login Credentials

### Admin Account
- **Email:** admin@grocery.com
- **Password:** admin123
- **Access:** Full CRUD operations (Create, Edit, Delete products)

### User Account
- **Email:** user@grocery.com
- **Password:** user123
- **Access:** View products only (Read-only)

## 📁 Project Structure

```
grocery-project/
├── index.html          # Login/Registration page
├── dashboard.html      # Main dashboard with products
├── styles.css          # All styling
├── auth.js             # Authentication system
├── app.js              # Product management & CRUD operations
└── README.md           # This file
```

## 🎯 Features Breakdown

### Authentication System
- User login and registration
- Password-based authentication
- Role assignment (Admin/User)
- Session management using localStorage

### Product Management (Admin Only)
- **Create** - Add new products with name, category, price, stock, description, and image
- **Read** - View all products in a beautiful grid layout
- **Update** - Edit existing products
- **Delete** - Remove products from the store

### User Features
- View all products
- Search products by name or description
- Filter products by category
- View product details (price, stock, description)

### Admin Features
- All user features PLUS:
- Add new products
- Edit existing products
- Delete products
- Full product management

## 🎨 Design Features

- **Color Scheme:**
  - Primary: Purple gradient (#667eea to #764ba2)
  - Success: Green (#10b981)
  - Danger: Red (#ef4444)
  - Clean white cards with shadows

- **Animations:**
  - Smooth fade-in effects
  - Hover animations on cards
  - Modal slide-up animations
  - Button hover effects

- **Responsive:**
  - Mobile-friendly design
  - Adaptive grid layout
  - Touch-friendly buttons

## 📝 Usage Instructions

### For Users:
1. Login with user credentials
2. Browse products
3. Use search to find specific products
4. Filter by category

### For Admins:
1. Login with admin credentials
2. View all products
3. Click "Add New Product" to create products
4. Click "Edit" on any product to modify it
5. Click "Delete" to remove products

## 🔧 Customization

### Adding New Categories:
Edit `app.js` and add categories to the select dropdown in the modal form.

### Changing Colors:
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    /* ... */
}
```

### Adding More Default Products:
Edit the `loadProducts()` function in `app.js` to add more default products.

## 💾 Data Storage

- All data is stored in browser's localStorage
- Users data: `localStorage.getItem('users')`
- Products data: `localStorage.getItem('products')`
- Current session: `localStorage.getItem('currentUser')`

## 🌐 Browser Compatibility

- Chrome (Recommended)
- Firefox
- Safari
- Edge
- Any modern browser with JavaScript enabled

## 📱 Responsive Breakpoints

- Desktop: 1200px and above
- Tablet: 768px - 1199px
- Mobile: Below 768px

## 🎯 Future Enhancements

- Shopping cart functionality
- Order management
- Product images upload
- User profile management
- Product reviews and ratings
- Export/Import data

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Credits

Built with pure HTML, CSS, and JavaScript - no frameworks required!

---

**Enjoy managing your grocery store! 🛒✨**

