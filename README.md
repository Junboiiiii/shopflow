# 🛍️ ShopFlow — Angular E-commerce App

A modern, fully responsive e-commerce single-page application built with Angular 19.
Live Demo: [Coming Soon](#)

---

## 📸 Features

- 🛒 Browse 100+ products from DummyJSON API
- 🔍 Search products by name, brand or category
- 🗂️ Filter products by category
- 📦 Product detail page with ratings and stock info
- 🛍️ Cart with quantity controls and order summary
- 💳 Checkout with form validation and multiple payment methods
- 🏦 Payment methods: DuitNow, Visa/Mastercard, ShopFlow Credit, Apple Pay
- 🌙 Smooth 3D page transition animations
- 🔔 Toast notifications for cart actions
- 💰 Prices displayed in Malaysian Ringgit (MYR)
- 📱 Fully responsive design

---

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| Angular 19 | Frontend framework |
| TypeScript | Type safety |
| SCSS + BEM | Styling methodology |
| Angular Signals | Reactive state management |
| Angular Animations | Page transitions & UI effects |
| Reactive Forms | Form handling & validation |
| HttpClient | REST API integration |
| DummyJSON API | Product data source |
| Font Awesome | Icon library |

---

## 📁 Project Structure
```
src/app/
├── core/
│   ├── animations/       # Route transition animations
│   └── services/         # ProductService, CartService, ToastService
├── shared/
│   └── components/       # Navbar, Toast
├── features/
│   ├── home/             # Landing page
│   ├── products/         # Product listing with search & filter
│   ├── product-detail/   # Single product view
│   ├── cart/             # Shopping cart
│   └── checkout/         # Order form & payment
└── models/               # TypeScript interfaces
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js v18+
- Angular CLI v19+

### Installation
```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/shopflow.git

# Navigate into the project
cd shopflow

# Install dependencies
npm install

# Start development server
ng serve
```

Then open `http://localhost:4200` in your browser.

---

## 🔌 API Reference

This project uses [DummyJSON](https://dummyjson.com) as the product data source.

| Endpoint | Description |
|---|---|
| `/products?limit=100` | Fetch all products |
| `/products/:id` | Fetch single product |
| `/products/categories` | Fetch all categories |

Prices are converted from USD to MYR using a fixed rate of **4.7**.

---

## 📦 Build for Production
```bash
ng build
```

Output will be in the `dist/` folder.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@your_username](https://github.com/your_username)
- LinkedIn: [your_linkedin](https://linkedin.com/in/your_linkedin)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).