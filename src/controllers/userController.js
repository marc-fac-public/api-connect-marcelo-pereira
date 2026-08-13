import crypto from 'crypto';
import users from '../data/usersData.js';

// GET /api/users
export const getAllUsers = (req, res) => {
    return res.status(200).json({ data: users });
};

// GET /api/users/:id
export const getUserById = (req, res) => {
    const user = users.find(u => u.id === req.params.id);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    return res.status(200).json({ data: user });
};

// POST /api/users
export const createUser = (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }
    const newUser = {
        id: crypto.randomUUID(),
        name,
        email
    };
    users.push(newUser);
    return res.status(201).json({ data: newUser });
};

// PUT/PATCH /api/users/:id
export const updateUser = (req, res) => {
    const user = users.find(u => u.id === req.params.id);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    const { name, email } = req.body;
    
    if (!name && !email) {
        return res.status(400).json({ error: 'At least one field (name or email) is required to update' });
    }
    
    if (name) user.name = name;
    if (email) user.email = email;
    
    return res.status(200).json({ data: user });
};

// DELETE /api/users/:id
export const deleteUser = (req, res) => {
    const index = users.findIndex(u => u.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    users.splice(index, 1);
    return res.status(204).send();
};
