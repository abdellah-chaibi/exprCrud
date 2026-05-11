const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'users.json');

app.use(express.json());

function readData() {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
}

function writeData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});

//get all users
app.get('/users', (req, res) => {
    const data = readData();
    res.json(data.users);
});

//get user by id
app.get('/users/:id', (req, res) => {
    const data = readData();
    const user = data.users.find(u => u.id == req.params.id);

    if (!user) {
        return res.status(404).json({ message: 'user not found' });
    }

    res.json(user);
});

// create user 
app.post('/users', (req, res) => {
    const data = readData();
    const newUser = {
        id: req.body.id,
        name: req.body.name,
        email: req.body.email,
        age: req.body.age,
        active: req.body.active
    };

    data.users.push(newUser);
    writeData(data);
    res.status(201).json(newUser);
});

//update user 
app.put('/users/:id', (req, res) => {
    const data = readData();
    const userIndex = data.users.findIndex(u => u.id == req.params.id);

    if (userIndex === -1) {
        return res.status(404).json({ message: 'user not found' });
    }       

    data.users[userIndex] = {
        id: Number(req.params.id),
        name: req.body.name,
        email: req.body.email,
        age: req.body.age,
        active: req.body.active
    };

    writeData(data);
    res.json(data.users[userIndex]);  
});

//delete user 
app.delete('/users/:id', (req, res) => {
    const data = readData();
    const userIndex = data.users.findIndex(u => u.id == req.params.id);

    if (userIndex === -1) {
        return res.status(404).json({ message: 'user not found' });
    }

    const deletedUser = data.users.splice(userIndex, 1);
    writeData(data);
    res.json(deletedUser[0]);
});
