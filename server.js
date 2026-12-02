const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let items = [];
let nextId = 1;

// GET /items
app.get('/items', (req, res) => {
    res.json(items);
});

// GET /items/:id
app.get('/items/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const item = items.find(i => i.id === id);
    if (!item) return res.status(404).json({ error: "Item not found" });
    res.json(item);
});

// POST /items
app.post('/items', (req, res) => {
    const { name, price } = req.body || {};
    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({ error: "name is required" });
    }
    const item = { id: nextId++, name, price };
    items.push(item);
    res.status(201).json(item);
});

// PUT /items/:id
app.put('/items/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const item = items.find(i=>i.id === id);
    if (!item) return res.status(404).json({ error: "Item not found" });

    const { name, price } = req.body || {};
    if (name !== undefined) item.name = name;
    if (price !== undefined) item.price = price;

    res.json(item);
});

// DELETE /items/:id
app.delete('/items/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const idx = items.findIndex(i=>i.id === id);
    if (idx === -1) return res.status(404).json({ error: "Item not found" });
    items.splice(idx, 1);
    res.status(204).send();
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

module.exports = app;