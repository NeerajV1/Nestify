# Nestify — Property Rental & Management Platform

A robust, full-stack web application designed for property listings and rental management, built following the Model-View-Controller (MVC) architectural pattern. Designed to demonstrate clean backend separation, cloud database persistence, and scalable routing.

## 🚀 Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB Atlas (NoSQL), Native Node.js MongoDB Driver
* **Templating & UI:** EJS (Embedded JavaScript Templates), Tailwind CSS
* **Environment & Security:** Dotenv (`dotenv`), Git / GitHub Version Control

---

## 📂 Architecture & Project Structure

The project strictly follows the **MVC architecture** to maintain clear separation of concerns between business logic, routing, and UI views:

```text
├── config/             # Database connection and client configuration
├── controllers/        # Request handlers and core business logic
├── models/             # Data access layers and schema logic
├── routes/             # Modular Express routers for listings and user features
├── views/              # Dynamic EJS templates and Tailwind styles
├── public/             # Static assets (CSS outputs, images)
├── app.js              # Application entry point and middleware configuration
├── .env.example        # Environment variable template
└── package.json        # Project metadata and dependencies
⚙️ Core Features
Property Listing CRUD: Full create, read, update, and delete operations for property owners and managers.

Persistent Storage: Migrated from local file storage to MongoDB Atlas, leveraging connection pooling and asynchronous async/await queries.

Favourites System: Relational bookmarking logic allowing users to curate preferred listings.

Responsive Styling: Clean, modern UI components styled with Tailwind CSS.

🛠️ Getting Started & Installation
Follow these steps to run the project locally on your machine:

1. Clone the Repository
Bash
git clone [https://github.com/neervazirani/nestify.git](https://github.com/neervazirani/nestify.git)
cd nestify
2. Install Dependencies
Bash
npm install
3. Configure Environment Variables
Create a .env file in the root directory and add your MongoDB Atlas connection string:

Code snippet
MONGO_URI=your_mongodb_atlas_connection_string_here
PORT=3000
4. Run the Application
Start the server using nodemon for development:

Bash
npm run dev
Open your browser and navigate to http://localhost:3000.

🗺️ Roadmap & Future Enhancements
[ ] User Authentication & Authorization (JWT-based secure login/logout and session management)

[ ] Advanced search and dynamic filtering by location, price range, and amenities

[ ] Booking and reservation scheduling engine

👤 Author
Neeraj Vazirani
Linkedin:www.linkedin.com/in/neeraj-vazirani
