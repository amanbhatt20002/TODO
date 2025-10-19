# 📝 TODO Application

A full-stack todo application built with React frontend and Node.js backend, featuring user authentication and CRUD operations for task management.

## 🚀 Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Task Management**: Create, read, update, and delete todos
- **Status Tracking**: Mark tasks as completed or pending
- **User-Specific Data**: Each user can only access their own todos
- **Responsive Design**: Modern UI with Tailwind CSS
- **Real-time Updates**: Immediate UI updates for all operations

## 🛠️ Tech Stack

### Frontend
- **React 19.1.1** - UI framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Styling framework
- **Axios** - HTTP client for API calls
- **React Router DOM** - Client-side routing
- **React Context API** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
to-do/
├── backend/                 # Backend API server
│   ├── config/
│   │   └── db.js           # Database connection
│   ├── controller/
│   │   └── userController.js # API controllers
│   ├── middleware/
│   │   └── authUser.js     # Authentication middleware
│   ├── model/
│   │   ├── user.model.js   # User schema
│   │   └── todo.model.js   # Todo schema
│   ├── route/
│   │   └── userRoute.js     # API routes
│   ├── index.js            # Server entry point
│   └── package.json        # Backend dependencies
├── todos/                   # Frontend React app
│   ├── src/
│   │   ├── context/
│   │   │   └── AppContext.jsx # Global state management
│   │   ├── page/
│   │   │   ├── Login.jsx   # Authentication page
│   │   │   └── Todo.jsx    # Main todo interface
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # App entry point
│   └── package.json        # Frontend dependencies
└── README.md               # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd to-do
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../todos
   npm install
   ```

4. **Environment Setup**
   
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGODB_URL=mongodb://localhost:27017
   MONGODB_NAME=todoapp
   JWT_SECRET=your_jwt_secret_key_here
   ```

   Create a `.env` file in the `todos` directory:
   ```env
   VITE_BACKEND_URL=http://localhost:5000
   ```

5. **Start the Backend Server**
   ```bash
   cd backend
   npm start
   ```

6. **Start the Frontend Development Server**
   ```bash
   cd todos
   npm run dev
   ```

7. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## 📊 API Endpoints

### Authentication
- `POST /api/user/register` - Register a new user
- `POST /api/user/login` - Login user

### Todo Operations (Protected Routes)
- `GET /api/user/getAllTodo` - Get all todos for authenticated user
- `POST /api/user/add-todo` - Create a new todo
- `PUT /api/user/updateTodo/:id` - Update a todo
- `DELETE /api/user/delete-todo/:id` - Delete a todo
- `PATCH /api/user/change-status/:id` - Toggle todo completion status

### Request/Response Examples

#### Register User
```json
POST /api/user/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "registerd",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Add Todo
```json
POST /api/user/add-todo
Headers: Authorization: Bearer <token>
{
  "title": "Complete project documentation"
}

Response:
{
  "success": true,
  "message": "todo added",
  "todo": {
    "_id": "todo_id",
    "title": "Complete project documentation",
    "completed": false,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "user": "user_id"
  }
}
```

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed)
}
```

### Todo Model
```javascript
{
  title: String (required),
  completed: Boolean (default: false),
  createdAt: Date (default: Date.now),
  user: ObjectId (required, references User)
}
```

## 📊 Data Model Diagram

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        string name
        string email UK
        string password
        date createdAt
        date updatedAt
    }
    
    TODO {
        ObjectId _id PK
        string title
        boolean completed
        date createdAt
        ObjectId user FK
    }
    
    USER ||--o{ TODO : "has many"
```

## 🔐 Authentication Flow

1. User registers/logs in
2. Server validates credentials
3. JWT token is generated and sent to client
4. Client stores token in localStorage
5. All subsequent requests include token in Authorization header
6. Server validates token for protected routes

## 🎨 Frontend Features

- **Login/Register Page**: Toggle between login and registration forms
- **Todo Dashboard**: Clean interface for managing tasks
- **Real-time Updates**: Immediate UI feedback for all operations
- **Responsive Design**: Works on desktop and mobile devices
- **Status Indicators**: Visual feedback for completed tasks

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or use a cloud MongoDB service
2. Update environment variables with production values
3. Deploy to platforms like Heroku, Railway, or AWS

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy to platforms like Vercel, Netlify, or AWS S3

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**AMAN BHATT**

## 🔧 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure MongoDB is running
   - Check connection string in environment variables

2. **CORS Issues**
   - Verify backend CORS configuration
   - Check frontend API URL configuration

3. **Authentication Errors**
   - Ensure JWT_SECRET is set
   - Check token expiration

4. **Port Conflicts**
   - Change PORT in backend .env file
   - Update VITE_BACKEND_URL in frontend .env file

## 📞 Support

For support or questions, please open an issue in the repository.
