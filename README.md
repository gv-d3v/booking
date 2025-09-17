# BookingGo 🏨

BookingGo is a modern, full-stack web application designed to replicate the core functionalities of a booking platform like Airbnb. It provides a seamless user experience for searching, viewing, and reserving accommodations. The project is built with the Next.js App Router, featuring a robust backend, an interactive frontend, and a secure authentication system.

---

## 🚀 Live Demo

The application is live and can be tested at the following URL:

**[https://www.bookingotrip.com/](https://www.bookingotrip.com/)**

---

## ⚖️ License & Usage

© 2024 [Goran Vujkovic/gv-d3v]. All Rights Reserved.

**This project is for demonstration purposes only. You are not permitted to copy, distribute, or use this code for commercial or non-commercial purposes without prior written permission.**

---

## ✨ Features

* **👤 Full User Authentication**: Secure user registration and login system using **NextAuth.js** with credentials provider. Passwords are encrypted using **bcrypt.js**.
* **🔍 Advanced Search & Filtering**:
    * Search for accommodations by destination, dates, and number of guests.
    * Filter results by price range and a comprehensive list of amenities.
    * Search state is synced with the URL, allowing for shareable and bookmarkable search results.
* **🏠 Dynamic Accommodation Listings**:
    * Paginated home page that displays available accommodations in a clean, card-based layout.
    * Detailed accommodation pages with a **Swiper.js** image gallery, full description, amenities, and location info.
* **📅 Reservation System**:
    * Authenticated users can book accommodations through an intuitive modal form.
    * An integrated calendar (**react-calendar**) fetches and disables already booked dates in real-time to prevent booking conflicts.
* **👤 User Profile Dashboard**:
    * A dedicated section for users to view all their upcoming and past reservations.
    * Full CRUD functionality: Users can **view**, **update** (e.g., change dates or notes), and **cancel** their reservations.
* **🗺️ Interactive Map**: Utilizes **react-simple-maps** and D3 libraries to allow destination selection via an interactive world map.
* **📱 Responsive Design**: A mobile-first approach ensures a great user experience on all devices, with context-aware side menus for easy navigation.

---

## 🛠️ Tech Stack

* **Framework**: **Next.js** 14 (App Router)
* **Language**: JavaScript
* **Authentication**: **NextAuth.js**
* **Database**: **MongoDB** with **Mongoose**
* **Frontend**:
    * **React**
    * **React Context API** (for global state management)
* **UI/UX Libraries**:
    * **Swiper.js**: For image carousels
    * **react-calendar**: For date selection
    * **react-simple-maps** & **d3**: For the interactive destination map
    * **GSAP**: For animations
* **Utilities**:
    * **bcrypt.js**: For password hashing
    * **lodash**: For utility functions like debouncing
    * **uuid**: For generating unique IDs
* **Styling**:
    * **Tailwind CSS**
    * Custom CSS

---

## 🚀 Future Enhancements

Here are some of the planned features to further enhance the application:

* **📧 Email Confirmations**:
    * Implement registration mail confirmation to verify user accounts.
    * Send automated email confirmations upon successful reservation.
* **💬 Messaging System**: A real-time chat feature for users to communicate with property owners or support.
* **🌐 Multi-Language Support**: Internationalize the application to support multiple languages.
* **🛡️ Admin Dashboard**:
    * A dedicated interface for administrators.
    * Ability for admins to approve or deny pending reservations.
* **🎟️ Vouchers & Promotions**: A system for creating and applying promo codes or vouchers at checkout.
* **🤖 CAPTCHA Verification**: Integrate a service like reCAPTCHA during registration to prevent spam.
* **🎧 Live Support**: A helpdesk feature with live chat support for users.
