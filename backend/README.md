# Backend Task - Todo CRUD API

## API Endpoints
- `GET /todos` - Get all todos
- `POST /todos` - Create a new todo
- `PUT /todos/:id` - Update a todo
- `DELETE /todos/:id` - Delete a todo
- `GET /health` - Health check

## Setup Instructions
```bash
npm install
npm start
```

Server runs on `http://localhost:3001`

## API Usage Examples

### Create Todo
```bash
curl -X POST http://localhost:3001/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn React", "completed": false}'
```

### Get All Todos
```bash
curl http://localhost:3001/todos
```

### Update Todo
```bash
curl -X PUT http://localhost:3001/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn React Advanced", "completed": true}'
```

### Delete Todo
```bash
curl -X DELETE http://localhost:3001/todos/1
```

## Features
- ✅ Full CRUD operations
- ✅ Input validation
- ✅ JSON file storage
- ✅ Proper HTTP status codes
- ✅ Error handling
- ✅ CORS enabled

## Data Storage
Uses local JSON file (`todos.json`) for persistence.