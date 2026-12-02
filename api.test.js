const request = require('supertest');
const app = require('./server');

describe('Item API', () => {
    let createdItem;

    it('GET / -items should return empty array initially', async () => {
        const res = await request(app).get('/items');
        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual([]);
    });

    it('POST /items should create a new item', async() => {
        const res = await request(app).post('/items').send({name: 'Banana', price: 1.2});
        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('id');
        expect(res.body.name).toBe('Banana');

        createdItem = res.body;
    });

    it('GET /items/:id should return created item', async() => {
        const res = await request(app).get(`/items/${createdItem.id}`);
        expect(res.statusCode).toBe(200);
        expect(res.body.name).toBe('Banana');
    });

    it('PUT /items/:id should update an item', async () => {
        const res = await request(app).put(`/items/${createdItem.id}`).send({price: 1.5});
        expect(res.statusCode).toBe(200);
        expect(res.body.price).toBe(1.5);
    });

    it('DELETE /items/:id should remove item', async () => {
        const res = await request(app).delete(`/items/${createdItem.id}`);
        expect(res.statusCode).toBe(204);
    });

    it('GET /items/:id should return 404 for deleted item', async() => {
        const res = await request(app).get(`/items/${createdItem.id}`);
        expect(res.statusCode).toBe(404);
    });

});