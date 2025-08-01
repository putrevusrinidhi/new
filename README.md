# 📈 Portfolio Management System

A complete **MERN stack** portfolio management application with real-time analytics, interactive charts, and full CRUD operations.

![Portfolio Management](https://img.shields.io/badge/Portfolio-Management-blue)
![MERN Stack](https://img.shields.io/badge/MERN-Stack-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen)
![React](https://img.shields.io/badge/React-18+-blue)
![Node.js](https://img.shields.io/badge/Node.js-Latest-green)

## ✨ Features

### 🎯 Core Functionality
- ✅ **Add Portfolio Items** - Create new investments with validation
- ✅ **View Portfolio** - Beautiful table with type-coded badges
- ✅ **Edit/Delete Items** - Full CRUD operations with confirmation
- ✅ **Interactive Charts** - Pie charts showing portfolio distribution
- ✅ **Real-time Updates** - Live data refresh without page reload

### 🎨 User Experience
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **Form Validation** - Client-side and server-side validation
- ✅ **Loading States** - Visual feedback for all operations
- ✅ **Error Handling** - Comprehensive error messages
- ✅ **Type Color Coding** - Visual distinction for asset types

### 🔧 Technical Features
- ✅ **RESTful API** - Clean API architecture
- ✅ **MongoDB Integration** - Persistent data storage
- ✅ **Data Validation** - Joi schema validation
- ✅ **Security** - CORS, rate limiting, input sanitization
- ✅ **Logging** - Comprehensive request/error logging

## 🛠 Tech Stack

### Frontend
- **React.js 18+** - Modern functional components with hooks
- **Chart.js** - Interactive data visualizations
- **Tailwind CSS** - Utility-first styling
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB Atlas** - Cloud database
- **Joi** - Data validation
- **CORS** - Cross-origin resource sharing

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- Git

### Installation & Setup

1. **Clone the repository:**
```bash
git clone https://github.com/putrevusrinidhi/portfolio-management-.git
cd portfolio-management
```

2. **Backend Setup:**
```bash
cd backend
npm install

# Configure environment variables
cp .env.example .env
# Edit .env with your MongoDB Atlas connection string
```

3. **Frontend Setup:**
```bash
cd ../frontend
npm install
```

4. **Start Development Servers:**

**Backend** (Terminal 1):
```bash
cd backend
npm start
# Runs on http://localhost:3001
```

**Frontend** (Terminal 2):
```bash
cd frontend
npm start
# Runs on http://localhost:3000
```

5. **Open your browser:** http://localhost:3000

## 📁 Project Structure

```
portfolio-management/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   └── portfolio.js     # API routes
│   │   ├── database/
│   │   │   ├── connection.js    # MongoDB connection
│   │   │   └── schema.js        # Database schema
│   │   └── server.js            # Express server
│   ├── .env                     # Environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddItemForm.jsx  # Add new items
│   │   │   ├── PortfolioTable.jsx # Display items
│   │   │   └── PortfolioChart.jsx # Charts
│   │   ├── App.js               # Main app component
│   │   └── api.js               # API client
│   └── package.json
└── README.md
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/v1/portfolio` | Get all portfolio items |
| `POST` | `/api/v1/portfolio` | Create new portfolio item |
| `PUT` | `/api/v1/portfolio/:id` | Update portfolio item |
| `DELETE` | `/api/v1/portfolio/:id` | Delete portfolio item |
| `GET` | `/api/v1/portfolio/stats/summary` | Get portfolio summary |
| `GET` | `/health` | Health check endpoint |

### Sample API Request
```javascript
// POST /api/v1/portfolio
{
  "name": "Apple Inc.",
  "type": "stock",
  "quantity": 100,
  "purchasePrice": 150.00,
  "purchaseDate": "2024-01-15T00:00:00.000Z"
}
```

## 🎨 Asset Types & Color Coding

| Type | Color | Badge |
|------|-------|-------|
| Stock | Green | 🟢 |
| Bond | Blue | 🔵 |
| Crypto | Purple | 🟣 |
| ETF | Yellow | 🟡 |
| Real Estate | Orange | 🟠 |
| Mutual Fund | Indigo | 🟦 |

## 🔧 Environment Variables

```env
# Backend/.env
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
MONGODB_DB_NAME=portfolioManagement
API_BASE_PATH=/api/v1
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
LOG_LEVEL=info
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests  
cd frontend
npm test
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy the build/ folder
```

### Backend (Heroku/Railway)
```bash
cd backend
# Set environment variables in your hosting platform
# Deploy the backend/ folder
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Contact

**Putreva Srinidhi**
- GitHub: [@putrevusrinidhi](https://github.com/putrevusrinidhi)
- Project: [Portfolio Management System](https://github.com/putrevusrinidhi/portfolio-management-)

## 🙏 Acknowledgments

- Built with [Create React App](https://github.com/facebook/create-react-app)
- Charts powered by [Chart.js](https://www.chartjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Database hosted on [MongoDB Atlas](https://www.mongodb.com/atlas)

---

⭐ **Star this repository if you found it helpful!**
