# 🚀 DevLink – Full-Stack Developer Social Media Platform

DevLink is a full-stack, LinkedIn-inspired social media platform made for developers. It lets users post updates, comment, connect, and build a personal feed in a sleek and developer-friendly environment.

---

## 🛠 Tech Stack

### 🔧 Frontend:
- **React 19**
- **Vite 7**
- **Tailwind CSS v4**
- **Material UI (MUI v7)**
- **Framer Motion**
- **Emotion**
- **Axios**
- **React Router v7**
- **React Markdown**
- **React Hot Toast**

### ⚙️ Backend:
- **Node.js**
- **Express.js**
- **MongoDB (Mongoose ODM)**
- **JWT Authentication**
- **Dotenv**
- **CORS**
- **Bcrypt**

---

## 📁 Project Structure

devlink/
├── backend/ # Node.js + Express backend
│ ├── controllers/ # Request handlers
│ ├── models/ # Mongoose schemas
│ ├── routes/ # API endpoints
│ ├── middlewares/ # Auth and error middlewares
│ ├── utils/ # Utility functions
│ ├── config/ # DB and env config
│ └── index.js # Entry point
│
├── frontend/ # React + Vite + Tailwind frontend
│ └── ... # React components, pages, etc.
│
├── .gitignore
├── README.md # You're reading it
└── package.json


---

## ✨ Key Features

- 🔐 User Authentication (JWT)
- 📝 Create, Edit, Delete Posts
- 💬 Comment on Posts
- 👍 Like/React to Posts
- 🌐 Share Posts
- 📄 Markdown Support for Posts
- 🌙 Light/Dark Theme
- 🖼️ Image Upload for Posts
- 🧑‍💼 Developer Profiles
- 🔔 Notifications (Coming soon)
- 📱 Mobile Responsive

---

## ⚙️ Setup Instructions

### 1. **Clone the Repository**

git clone https://github.com/<your-username>/devlink.git
cd devlink

2. Setup Backend
📦 Install Dependencies
cd backend
npm install

3.Create .env File
PORT=5000
MONGODB_URI=mongodb+srv://<your-db-uri>
JWT_SECRET=your_jwt_secret

▶️ Run the Server
npm start
API will be available at http://localhost:5000/api

3. Setup Frontend
📦 Install Dependencies

cd ../frontend
npm install


🔁 Configure API URL
Set your backend API base URL in the Axios instance (e.g., /src/services/api.js).

▶️ Run the Dev Server
npm run dev


🧑‍💻 Contributors
Satyam Singh – Fullstack Developer

📄 License
This project is licensed under the MIT License.

❤️ Acknowledgements
~Special thanks to:
~React
~Vite
~Tailwind CSS
~MongoDB Atlas
~MUI
~Framer Motion
