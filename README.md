# FlavorFusion

Welcome to FlavorFusion! This project is a modern and user-friendly restaurant website designed to provide a seamless dining experience for our customers. The site includes a searchable menu, featured dishes, reservations information and contact details.

## Features

- **Responsive Design**: Ensures the website looks great on all devices.
- **Interactive Menu**: Browse our delicious offerings with detailed descriptions and prices.
- **Menu Search, Filter and Sort**: Find dishes by name, filter by category (Starters, Mains, Desserts, Drinks) or maximum price (up to $5, $10 or $15) and sort by featured, price or name. The menu shows how many dishes match, with a clear-filters button and an empty state when nothing matches.
- **Featured Dishes**: A showcase of the house favourites on the home page.
- **Order List**: Add dishes to your order from any dish card (the button shows how many of that dish are already in your order), change quantities with + / -, remove a dish, see the total, or clear the order. Your order is saved in the browser (localStorage), so it is still there after a reload. The header shows how many items you have.
- **Online Reservations**: Book a table through our integrated reservation system.
- **Contact Information**: Find our location, phone number, and contact form for inquiries.
- **Customer Reviews**: Read feedback from our satisfied customers.

## Technologies Used

- **React 18**: UI components and state.
- **Vite**: Development server and build tool.
- **React Router**: Client-side routing.
- **JavaScript (ES Modules)**: Interactive features and functionality.
- **CSS**: Styling and layout.

## Installation

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/kaziMuntasirRahman/flavor-fusion.git
   ```
2. **Navigate to the Project Directory**:
   ```bash
   cd flavor-fusion
   ```
3. **Install Dependencies**:
   ```bash
   npm install
   ```

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```

5. **Open in Browser**:
   - Navigate to the local URL shown in the terminal (usually `http://localhost:5173`).

6. **Build for Production**:
   ```bash
   npm run build
   ```

## Usage

- **Home Page**: Browse the welcome message and featured dishes.
- **Menu**: Explore our diverse menu, search by dish name, filter by category and sort by price or name.
- **Your Order**: Use "Add to Order" on a dish, then check the Your Order section for quantities and the total.
- **Reservations**: Book a table by selecting the date, time, and number of guests.
- **Contact**: Reach out to us through the contact form or find our contact details.

## Project Structure

- `src/App.jsx` — Home page: header, hero, featured dishes, searchable menu, reservation call-to-action and footer.
- `src/main.jsx` — App entry point and router setup.
- `src/index.css` — Base styles.

## Contributing

We welcome contributions to improve FlavorFusion! Please follow these steps:

1. Fork the repository.
2. Create a new branch:
   ```bash
   git checkout -b feature-name
   ```
3. Make your changes and commit them:
   ```bash
   git commit -m "Describe your feature"
   ```
4. Push to the branch:
   ```bash
   git push origin feature-name
   ```
5. Open a Pull Request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for more details.

## Contact

For any inquiries or feedback, please contact us at info@flavorfusion.com.

---

Afwan.
