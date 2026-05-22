# Todo Backend API

A backend Todo API built using Node.js, Express.js, MongoDB, and JWT Authentication.

## Features

- User Registration
- User Login
- Password Hashing with bcrypt
- JWT Authentication
- Protected Routes
- Create Todo
- Get Todos
- Update Todo
- Delete Todo
- MongoDB Database Integration
- Error Handling Middleware

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Nodemon

## Installation

Clone the repository:

```bash
git clone https://github.com/hamdan271206-eng/todo-backend-api.git
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root folder:

```env
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
PORT=4500
```

## Run the Server

```bash
npm run dev
```

## API Endpoints

### Auth Routes

#### Register User

```http
POST /register
```

#### Login User

```http
POST /login
```

---

### Todo Routes

#### Get Todos

```http
GET /todos
```

#### Create Todo

```http
POST /todos
```

#### Update Todo

```http
PUT /todos/:id
```

#### Delete Todo

```http
DELETE /todos/:id
```

## Author

Hamdan Naved
