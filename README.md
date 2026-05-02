# 💱 Multi Currency Expense Splitter

A full-stack web application that helps users manage and split expenses across multiple currencies with real-time conversion and accurate settlement tracking.

---

## 📌 Overview

The Multi Currency Expense Splitter allows users to:
- Track shared expenses in different currencies  
- Automatically convert currencies using real-time exchange rates  
- Split expenses among group members  
- View balances and settle payments easily  

This application is ideal for travel groups, roommates, and teams managing shared costs globally.

---

## 🚀 Features

- 🔐 User Authentication (JWT-based)
- 👥 Group Creation & Management
- 💱 Multi-Currency Expense Support
- 🔄 Real-Time Currency Conversion
- ⚖️ Equal & Custom Expense Splitting
- 📊 Balance Tracking (Who owes whom)
- 💳 Settlement System
- 📄 PDF Report Generation
- 📬 Invite System for Groups
- 🛠️ Support Ticket System
- ⚙️ Account Settings Management

---

## 🏗️ Tech Stack

### Frontend
- React.js  
- Vite  
- Axios  
- React Router  

### Backend
- Node.js  
- Express.js  

### Database
- MongoDB  
- Mongoose  

### Tools
- Thunder Client (API Testing)  
- JWT (Authentication)  
- Currency Exchange API  

---

## 📁 Project Structure

MultiCurrency_project/

├── backend/  
│   ├── config/  
│   ├── controllers/  
│   ├── middleware/  
│   ├── models/  
│   ├── server.js  
│   └── .env  

├── client/  

---

## ⚙️ Setup Instructions

### 1. Clone the Repository

git clone https://github.com/pujitha244/Multi-Currency-Expense-Splitter.git  
cd Multi-Currency-Expense-Splitter  

---

### 2. Backend Setup

cd backend  
npm install  

Create a `.env` file:

MONGO_URI=your_mongodb_url  
JWT_SECRET=your_secret_key  
PORT=5000  

Run the server:

npm start  

---

### 3. Frontend Setup

cd client  
npm install  
npm run dev  

---

## 🔌 API Endpoints (Sample)

### Auth
- POST /api/auth/register  
- POST /api/auth/login  

### Groups
- POST /api/groups/create  
- GET /api/groups  

### Expenses
- POST /api/expenses/add  
- GET /api/expenses  

### Transactions
- POST /api/transactions/settle  
- GET /api/transactions/balances  

---

## 🧪 API Testing

APIs are tested using Thunder Client (VS Code Extension).

---

## 📊 Workflow

1. User logs in  
2. Creates or joins a group  
3. Adds expenses in any currency  
4. System converts currency  
5. Splits expenses among users  
6. Displays balances  
7. Users settle payments  

---

## 🎥 Demo Videos

📌 Full Project Demo  
👉 https://drive.google.com/file/d/1fUUpNWyS4qQCt5MwAkK9hGYVJ2HTxYmr/preview  

📌 Frontend Demo  
👉 https://drive.google.com/file/d/1eFEhrQMgiMWr5iKHwtHuGPLsnv7GsoSj/preview  

📌 Backend Demo  
👉 https://drive.google.com/file/d/1fQoLOH5B_yrpCcJ8OPP_A5CgV1Ulq9VM/preview  

---

## 📸 Screenshots

- Dashboard  
- Add Expense  
- Group Management  
- Reports Page  
- Settings Page  

---

## 🔮 Future Enhancements

- Mobile application (React Native)  
- Payment gateway integration  
- Offline support  
- AI-based expense insights  
- Notifications system  

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork the repository and submit a pull request.

---

## 📄 License

This project is for educational purposes.

---

## 👨‍💻 Author

Pujitha  
GitHub: https://github.com/pujitha244  

---

## ⭐ Acknowledgements

- MongoDB Documentation  
- React Documentation  
- Currency Exchange API  

---

## 🚀 Final Note

This project demonstrates full-stack development skills including REST API design, MVC architecture, database management, and user interface development.