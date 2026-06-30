import { test, expect } from '@playwright/test';
import { z } from 'zod';
import { validateResponse } from '../../src/helpers/schema-validator';

const BASE_URL = 'https://jsonplaceholder.typicode.com';



test.describe('JSONPlaceholder API', () => {
    test('GET posts', async ({ request }) => {
        const PostSchema = z.object({
            userId: z.number(),
            id: z.number(),
            title: z.string(),
            body: z.string(),
        });
        const response = await request.get(`${BASE_URL}/posts`);
        await validateResponse(response, PostSchema.array(), 200);
    });
    
    test('GET single post', async ({ request }) => {
        const PostSchema = z.object({
            userId: z.number(),
            id: z.number(),
            title: z.string(),
            body: z.string(),
        });
        
        const response = await request.get(`${BASE_URL}/posts/1`);
        const post = await validateResponse(response, PostSchema, 200);
        expect(post.id).toBe(1);
    });

    test('Get user array', async ({ request }) => {
        const UserSchema = z.object({
            id: z.number(),
            name: z.string(),
            username: z.string(),
            email: z.string(),
            address: z.object({
                street: z.string(),
                suite: z.string(),
                city: z.string(),
                zipcode: z.string(),
            geo: z.object({
                lat: z.string(),
                lng: z.string()
            })
        }),
            phone: z.string(),
            website: z.string(),
            company: z.object({
                name: z.string(),
                catchPhrase: z.string(),
                bs: z.string()
            })
        });

        const response = await request.get(`${BASE_URL}/users`);
        //const body = await response.json();
        const users = await validateResponse(response, UserSchema.array());
    });

    test('Validate business rules for todos', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/todos`);
        const todos = await response.json();
        //console.log(todos);

        for (const todo of todos) {
            expect(typeof todo.completed).toBe('boolean');
            expect(todo.title.length).toBeGreaterThan(0);
        }
    });

    test('POST new post', async ({ request }) => {
        const expectedResponseSchema = z.object({
            id: z.number(),
            title: z.string(),
            body: z.string(),
            userId: z.number()
        });
        
        const newPost = {
            title: 'New Post Title',
            body: 'This is the body of the new post.',
            userId: 1
        };

        const response = await request.post(`${BASE_URL}/posts`, {data: newPost});
        const createdPost = await validateResponse(response, expectedResponseSchema, 201);
        //console.log(createdPost);

        await validateResponse(response, expectedResponseSchema, 201);

        expect(createdPost.title).toBe(newPost.title);
        expect(createdPost.body).toBe(newPost.body);
        expect(createdPost.userId).toBe(newPost.userId);    
    });
    
    test('Mocked POST new post', async ({ page }) => {
        const mockResponse = {
            id: 999,
            title: 'Mocked Title',
            body: 'Mocked body',
            userId: 1
        };

        await page.route(`${BASE_URL}/posts`, route => {
            route.fulfill({
            status: 201,
            contentType: 'application/json',
            body: JSON.stringify(mockResponse)
            });
        });

        // Trigger the mocked request manually
        const response = await page.request.post(`${BASE_URL}/posts`);
        const data = await response.json();

        expect(data.title).toBe('Mocked Title');
    });
});
