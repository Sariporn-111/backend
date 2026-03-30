# Elysia with Bun runtime

## Getting Started

To get started with this template, simply paste this command into your terminal:

```bash
bun create elysia ./elysia-example
```

## Development

To start the development server run:

```bash
bun run dev
```

Open http://localhost:3000/ with your browser to see the result.

# API Documentation

## Auth

### Register

POST /auth/register
body:
{
"name": "string",
"email": "string",
"password": "string"
}

### Login

POST /auth/login
body:
{
"email": "string",
"password": "string"
}

---

## Users

### Get all users

GET /users

### Create user

POST /users

### Update user (ต้องมี token)

PUT /users/:id

### Delete user

DELETE /users/:id
