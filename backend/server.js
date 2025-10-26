const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const DATA_FILE = path.join(__dirname, 'todos.json');

app.use(cors());
app.use(express.json());

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

// Helper functions
const readTodos = () => {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

const writeTodos = (todos) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
};

const validateTodo = (todo) => {
    if (!todo.title || typeof todo.title !== 'string' || todo.title.trim() === '') {
        return 'Title is required and must be a non-empty string';
    }
    if (todo.completed !== undefined && typeof todo.completed !== 'boolean') {
        return 'Completed must be a boolean';
    }
    return null;
};

// Routes

// GET /todos - Get all todos
app.get('/todos', (req, res) => {
    try {
        const todos = readTodos();
        res.json(todos);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read todos' });
    }
});

// POST /todos - Create a new todo
app.post('/todos', (req, res) => {
    try {
        const validation = validateTodo(req.body);
        if (validation) {
            return res.status(400).json({ error: validation });
        }

        const todos = readTodos();
        const newTodo = {
            id: Date.now(),
            title: req.body.title.trim(),
            completed: req.body.completed || false,
            createdAt: new Date().toISOString()
        };

        todos.push(newTodo);
        writeTodos(todos);
        res.status(201).json(newTodo);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create todo' });
    }
});

// PUT /todos/:id - Update a todo
app.put('/todos/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const validation = validateTodo(req.body);
        if (validation) {
            return res.status(400).json({ error: validation });
        }

        const todos = readTodos();
        const todoIndex = todos.findIndex(todo => todo.id === id);

        if (todoIndex === -1) {
            return res.status(404).json({ error: 'Todo not found' });
        }

        todos[todoIndex] = {
            ...todos[todoIndex],
            title: req.body.title.trim(),
            completed: req.body.completed !== undefined ? req.body.completed : todos[todoIndex].completed,
            updatedAt: new Date().toISOString()
        };

        writeTodos(todos);
        res.json(todos[todoIndex]);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update todo' });
    }
});

// DELETE /todos/:id - Delete a todo
app.delete('/todos/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const todos = readTodos();
        const todoIndex = todos.findIndex(todo => todo.id === id);

        if (todoIndex === -1) {
            return res.status(404).json({ error: 'Todo not found' });
        }

        todos.splice(todoIndex, 1);
        writeTodos(todos);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete todo' });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});