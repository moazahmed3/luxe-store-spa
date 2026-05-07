# 🛒 E-Commerce SPA Website

![HTML5](https://img.shields.io/badge/HTML5-Structure-orange?style=for-the-badge&logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-Styling-blue?style=for-the-badge&logo=css3)
![Bootstrap](https://img.shields.io/badge/Bootstrap-UI-purple?style=for-the-badge&logo=bootstrap)
![JavaScript](https://img.shields.io/badge/JavaScript-Logic-yellow?style=for-the-badge&logo=javascript)
![SPA](https://img.shields.io/badge/Architecture-Single_Page_App-success?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-In_Progress-informational?style=for-the-badge)

---

# 📌 Project Overview

A fully responsive **E-Commerce Single Page Application (SPA)** built using:

- HTML5
- CSS3
- Bootstrap 5
- Vanilla JavaScript (ES6 Modules)

This project simulates a real-world online store experience without using any frontend frameworks like React or Vue.

The application is fully based on:

- DOM Manipulation
- JavaScript Modules
- LocalStorage
- Fetch API
- SPA Routing

---

# 🚀 Live Demo

> 🔗 Demo Link Here

---

# ✨ Features

## 🔐 Authentication System

- Login Page
- Register Page
- Session Management
- Route Protection
- Logout Functionality

---

## ✅ Advanced Validation

### Username
- Minimum 3 characters
- Cannot contain only numbers

### Email
- Regex Validation
- Duplicate Email Detection

### Age
- Numbers only
- Between 18 and 60

### Phone
- Egyptian Phone Validation
- Supports:
  - 010
  - 011
  - 012
  - 015

### Password
- Minimum 8 characters
- Uppercase letter
- Lowercase letter
- Number
- Special character

### Confirm Password
- Password matching validation

---

## 🛍️ Products System

- Fetch products from Fake Store API
- Product cards
- Product details modal
- Search products
- Filter by category
- Sort by price
- Add to cart
- Add to wishlist

---

## 🛒 Cart Features

- Add / Remove products
- Increase quantity
- Decrease quantity
- Calculate total price
- Save cart in LocalStorage

---

## ❤️ Wishlist

- Save favorite products
- Persistent storage using LocalStorage

---

## 🎨 UI Features

- Fully Responsive
- Bootstrap Components
- Custom Styling
- Hover Effects
- Smooth Transitions
- Toast Notifications
- Loading Spinner

---

# ✅ Features Checklist

- [x] SPA Architecture
- [x] Hash Routing
- [x] Authentication
- [x] Register Validation
- [x] Login Validation
- [x] Products API
- [x] Search System
- [x] Filter System
- [x] Sorting System
- [x] Cart System
- [x] Wishlist System
- [x] Responsive Design
- [x] LocalStorage Management
- [x] Modular JavaScript
- [x] Reusable Functions

---

# 🧠 Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure |
| CSS3 | Styling |
| Bootstrap 5 | Responsive UI |
| JavaScript ES6 | Application Logic |
| LocalStorage | Data Persistence |
| Fetch API | API Requests |
| Fake Store API | Products Data |

---

# 🌐 API Used

## Fake Store API

```bash
https://fakestoreapi.com/products
```

---

# 📁 Project Structure

```bash
src/
│
├── assets/
│   ├── images/
│   └── icons/
│
├── css/
│   ├── style.css
│   ├── auth.css
│   ├── home.css
│   └── responsive.css
│
├── js/
│   │
│   ├── main.js
│   │
│   ├── auth/
│   │   ├── login.js
│   │   ├── register.js
│   │   └── session.js
│   │
│   ├── products/
│   │   ├── products.js
│   │   ├── filters.js
│   │   ├── search.js
│   │   └── modal.js
│   │
│   ├── cart/
│   │   ├── cart.js
│   │   └── wishlist.js
│   │
│   ├── validation/
│   │   ├── validation.js
│   │   └── regex.js
│   │
│   ├── storage/
│   │   └── localStorage.js
│   │
│   ├── router/
│   │   └── router.js
│   │
│   ├── ui/
│   │   ├── alerts.js
│   │   ├── loader.js
│   │   └── render.js
│   │
│   └── utils/
│       ├── helpers.js
│       └── constants.js
│
├── pages/
│   ├── login.html
│   ├── register.html
│   └── home.html
│
└── index.html
```

---

# 🧩 Architecture Explanation

## Why SPA Architecture?

SPA makes the application:

- Faster
- More dynamic
- More modern
- Better user experience

Instead of reloading pages, content changes dynamically using JavaScript and DOM rendering.

---

## Why ES6 Modules?

Modules help:

- Organize code
- Improve scalability
- Separate responsibilities
- Reuse functions easily
- Make maintenance easier

Example:

```js
export const showAlert = () => {};
```

```js
import { showAlert } from "./ui/alerts.js";
```

---

## Why LocalStorage?

Since the project has no backend:

- LocalStorage simulates database behavior
- Stores users
- Stores cart
- Stores wishlist
- Stores current session

---

# 🛣️ SPA Routing System

The project uses:

```js
window.location.hash
```

Example Routes:

```bash
#/login
#/register
#/home
#/cart
```

---

# 🧠 State Management

State is managed manually using:

- JavaScript variables
- LocalStorage
- DOM Rendering

Example:

```js
let cart = JSON.parse(localStorage.getItem("cart")) || [];
```

---

# 💾 LocalStorage Structure

## Users

```js
users = [
  {
    username: "Moaz",
    email: "moaz@gmail.com",
    age: 22,
    phone: "01012345678",
    password: "Moaz@123"
  }
]
```

---

## Current User Session

```js
currentUser = {
  email: "moaz@gmail.com"
}
```

---

## Cart

```js
cart = [
  {
    id: 1,
    title: "Product",
    quantity: 2,
    price: 100
  }
]
```

---

# 🧪 Validation Rules

| Field | Validation |
|---|---|
| Username | Min 3 chars |
| Email | Valid email regex |
| Age | 18 - 60 |
| Phone | Egyptian phone regex |
| Password | Strong password |
| Confirm Password | Match password |

---

# 📸 Screenshots

## 🔐 Login Page

> Add Screenshot Here

---

## 📝 Register Page

> Add Screenshot Here

---

## 🏠 Home Page

> Add Screenshot Here

---

## 🛒 Cart Page

> Add Screenshot Here

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/your-username/project-name.git
```

---

## Open Project

```bash
cd project-name
```

---

## Run Project

You can use:

### VS Code Live Server

OR simply open:

```bash
index.html
```

---

# 📌 Example Accounts

```bash
Email: test@test.com
Password: Test@123
```

---

# ⚠️ Environment Notes

This project works completely on the frontend only.

No backend or database is used.

All data is stored using:

- LocalStorage
- Fake Store API

---

# 🧼 Best Practices Used

## ✅ Modular Architecture
Each feature is isolated in its own module.

---

## ✅ Separation of Concerns

- UI Logic separated
- Business Logic separated
- Validation separated
- Storage separated

---

## ✅ Reusable Components

Reusable functions used for:

- alerts
- rendering
- validation
- storage operations

---

## ✅ Clean Code Principles

- Meaningful naming
- Small functions
- Reusable logic
- Consistent structure

---

# 🔥 Future Improvements

- Backend Integration
- JWT Authentication
- Payment Gateway
- Admin Dashboard
- Product Pagination
- Dark Mode
- React Migration
- TypeScript Support

---

# 📝 Git Commit Convention

## Feature

```bash
feat: add login validation
```

## Fix

```bash
fix: solve cart duplication issue
```

## Refactor

```bash
refactor: improve products rendering logic
```

## Styling

```bash
style: update navbar responsive design
```

---

# 👨‍💻 Author

## Moaz Ahmed

Frontend Developer & Programming Instructor

---

# ⭐ Final Notes

This project is designed to simulate a real-world frontend architecture using only Vanilla JavaScript.

It is suitable for:

- Portfolio Projects
- Frontend Practice
- JavaScript Architecture Learning
- Junior / Mid-Level Demonstration

---

# 📄 License

This project is open-source and available for learning purposes.
