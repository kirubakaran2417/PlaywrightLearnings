import {test,expect} from '@playwright/test';

test.describe('Products tests', () => {
    test('GET users', async ({request}) => {
        const response = await request.get('https://jsonplaceholder.typicode.com/users');
        expect(response.status()).toBe(200);
        const users = await response.json();
        expect(users.length).toBe(10);
    });
    
    test('GET user by ID', async ({request}) => {
        const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
        expect(response.status()).toBe(200);
        const user = await response.json();
        expect(user.id).toBe(1);
        expect(user.name).toBe('Leanne Graham');
    });

    test('POST create new user', async ({request}) => {
        const newUser = {
            name: 'John Doe',
            username: 'johndoe',
            email: 'johndoe@example.com'
        };
        const response = await request.post('https://jsonplaceholder.typicode.com/users', {
            data: newUser
        });
        expect(response.status()).toBe(201);
        const user = await response.json();
        expect(user.name).toBe(newUser.name);
        expect(user.username).toBe(newUser.username);
        expect(user.email).toBe(newUser.email);
    });
});