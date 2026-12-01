
# ShopSphere 

ShopSphere is a responsive e-commerce frontend application built with React. It allows users to explore products, view product details, manage their shopping cart and wishlist, and create an account.

##  Features

### Authentication
- User Registration
- User Login and Logout
- Duplicate Email Validation
- Password Validation
- Protected Routes

### Products
- Fetch products from DummyJSON API
- View product details
- Search products by name
- Filter products by category
- Sort products by price and rating

### Shopping Cart
- Add products to cart
- Increase and decrease product quantity
- Remove products from cart
- Calculate total price
- Save cart data in localStorage

### Wishlist
- Add products to wishlist
- Remove products from wishlist
- Persist wishlist data

### Brand & About
- Explore available product brands
- Filter products by brand
- About ShopSphere information

### Responsive Design
- Responsive product grid
- Mobile navigation menu
- Responsive footer and pages

##  Technologies Used

- React
- JavaScript
- HTML5
- CSS3
- React Router
- Redux Toolkit
- Vite
- DummyJSON API
- Browser localStorage

## ⚙️ Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/waseemastro/ShopSphere.git
   ```

2. Open the project folder:

   ```bash
   cd shopsphere
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## 🌐 API

ShopSphere uses the DummyJSON Products API:

https://dummyjson.com/products

## 📁 Main Project Structure

```text
src/
├── components/
├── context/
├── pages/
├── services/
├── store/
├── styles/
├── App.jsx
└── main.jsx
```

## Authentication Note

This project uses localStorage-based authentication for frontend demonstration and academic purposes.

It is not intended for production use. A real-world application should use a secure backend authentication system.

##  Developer

**Waseem Khan**

Software Engineering Student

## License

This project was developed for educational and academic purposes.
