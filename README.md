# 🛍️ Little Things – Mini E-Commerce App

A responsive Mini E-Commerce Website developed using HTML, CSS, and JavaScript as part of the InternCircle Frontend Development Internship.

The application allows users to browse products, add items to a shopping cart, update quantities, calculate totals, and preview checkout details.

## 🚀 Live Demo

[View Live Website](https://tejassreee.github.io/Mini-E-Commerce-App/)

## 📌 Project Overview

Little Things is a beginner-friendly shopping website that demonstrates the core functionality of an online store. Product information is stored in JavaScript objects and dynamically displayed on the webpage.

Users can manage their shopping cart, view automatic price calculations, and preview their order through a checkout modal.

## ✨ Features

- **Dynamic Product Catalogue:** Displays 8 products using JavaScript objects.
- **Product Information:** Each product includes a unique ID, name, price, category, description, and visual placeholder.
- **Product Search:** Search for products by name or description.
- **Category Filtering:** Filter products based on their categories.
- **Add to Cart:** Add selected products to the shopping cart.
- **Quantity Management:** Increase or decrease product quantities.
- **Remove Items:** Remove individual products from the cart.
- **Automatic Item Count:** Displays the total number of items.
- **Price Calculation:** Automatically calculates subtotal, delivery fee, and grand total.
- **LocalStorage:** Saves cart information even after refreshing the browser.
- **Empty Cart Message:** Displays a friendly message when the cart has no products.
- **Checkout Preview:** Displays an order summary in a modal window.
- **Responsive Design:** Works across desktop, tablet, and mobile screens.

## 🛠️ Technologies Used

- HTML5 – Website structure
- CSS3 – Styling, layouts, animations, and responsive design
- JavaScript – Dynamic rendering, cart functionality, and calculations
- LocalStorage – Persistent shopping cart data
- VS Code – Development environment
- Live Server – Local website preview

## 📂 Project Structure

```text
Mini-E-Commerce-App/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🧮 Cart Calculation Logic

Product prices are stored as numeric values in JavaScript objects.

The subtotal is calculated using the JavaScript `reduce()` method by multiplying each product's price by its selected quantity.

**Delivery Rules:**
- Orders below ₹500: ₹40 delivery fee.
- Orders of ₹500 or above: Free delivery.

**Grand Total = Subtotal + Delivery Fee**

Currency values are displayed using:

```javascript
amount.toLocaleString('en-IN', {
  style: 'currency',
  currency: 'INR'
});
```

## 💾 LocalStorage Implementation

The shopping cart is stored in the browser using `localStorage` and `JSON.stringify()`.

When the website is reopened or refreshed, the saved cart is restored using `JSON.parse()`.

## ▶️ How to Run the Project

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html`.
4. Install the Live Server extension if it is not already installed.
5. Right-click `index.html`.
6. Select **Open with Live Server**.
7. The website will open in your browser.

No backend server, database, API key, or payment gateway is required.

## 🧪 Testing Checklist

- Add multiple products to the cart.
- Increase and decrease product quantities.
- Remove individual products.
- Remove the final product and verify the empty-cart message.
- Refresh the page and verify LocalStorage persistence.
- Check subtotal and grand total calculations.
- Verify delivery charges below and above ₹500.
- Open and close the checkout preview.
- Test the responsive layout on mobile devices.

## 🔐 Demo Checkout Notice

This is an educational frontend project. The checkout modal only displays an order summary. It does not process real payments or request credit/debit card information.

## 🎯 Learning Outcomes

Through this project, I practised:

- Rendering dynamic content from JavaScript arrays and objects.
- Using `map()`, `filter()`, `find()`, and `reduce()`.
- Managing shopping cart state.
- Handling DOM events and event delegation.
- Calculating product quantities and prices.
- Working with browser LocalStorage.
- Creating interactive modal interfaces.
- Building responsive web layouts.

## 👩‍💻 Developed By

**Tejassree R R**

- GitHub: https://github.com/Tejassreee
- LinkedIn: https://www.linkedin.com/in/tej-sree-427900459/

---
