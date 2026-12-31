# Little Things — Mini E-Commerce App

A beginner-friendly, responsive mini e-commerce website built with HTML, CSS and JavaScript. This project was created for the InternCircle capstone task.

## Features
- Eight made-up products stored in a JavaScript array with unique IDs, names, numeric prices, categories, descriptions and image-text/emoji placeholders.
- Product cards rendered dynamically from the JavaScript data.
- Search and category filtering.
- Add products to the cart, increase/decrease quantities and remove products.
- Cart item count, line totals, subtotal, delivery fee and grand total.
- Delivery is ₹40 for orders below ₹500; delivery is free for orders of ₹500 or more.
- Cart saved in LocalStorage and restored after refresh.
- Friendly empty-cart state and empty search results.
- Checkout preview modal. This is a demonstration only; it does not take payment or request card details.
- Responsive layout, keyboard focus styles and reduced-motion support.

## Technologies
- HTML5
- CSS3
- JavaScript (DOM, arrays, `map`, `filter`, `find`, `reduce`, event delegation)
- Browser LocalStorage

## Run locally
1. Extract the ZIP file.
2. Open the `Mini-E-Commerce-App` folder in VS Code.
3. Open `index.html` with the Live Server extension.
4. The app runs in your browser. No build tools, server backend, API key or payment service is required.

## Cart calculation
Prices are stored as numbers in the product array. The subtotal is calculated using `reduce()` by finding each product using its ID and multiplying its price by its cart quantity. Delivery is ₹40 when the subtotal is greater than ₹0 and below ₹500; otherwise it is ₹0. Grand total = subtotal + delivery. Currency formatting uses `toLocaleString('en-IN', { style: 'currency', currency: 'INR' })`.

## Suggested manual checks
- Add several products and confirm the item count and line totals.
- Increase and decrease quantities.
- Decrease a product to zero and confirm it disappears.
- Use Remove on a cart item.
- Remove the final item and check the empty-cart message.
- Refresh the page and confirm the cart is restored.
- Check delivery below ₹500 and free delivery at/above ₹500.
- Open and close the checkout preview.
- Test a search with no matching product and check the mobile layout.

## Demo safety
This is a frontend practice project. Checkout is only a preview. Do not enter payment details; no payment is collected.

## Developer
Tejassree R R  
GitHub: https://github.com/Tejassreee  
LinkedIn: https://www.linkedin.com/in/tej-sree-427900459/
