# Blog Management API

A content-based backend API built with NestJS, featuring role-based access control, blog post management, and comprehensive documentation.

## Features

- **User Authentication**: JWT-based authentication with registration and login
- **Role-Based Access Control**: User and Admin roles with different permissions
- **Blog Post Management**:
  - Create, read, update, delete posts
  - Publish/unpublish posts (Admin only)
  - Query filters for published/unpublished posts
- **Public APIs**: Read access to published posts without authentication
- **Protected APIs**: CRUD operations requiring authentication
- **Swagger Documentation**: Interactive API documentation
- **Global Exception Handling**: Consistent error responses

## Tech Stack

- **Framework**: NestJS
- **Database**: SQLite with TypeORM
- **Authentication**: JWT with Passport
- **Validation**: class-validator
- **Documentation**: Swagger/OpenAPI

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables (create `.env` file):
```env
DATABASE_URL=blog.db
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1h
```

3. Run the application:
```bash
npm run start:dev
```

4. Seed admin user (optional):
```bash
npx ts-node src/seeder.ts
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user

### Posts
- `GET /posts` - Get all posts (public for published, authenticated for all)
- `GET /posts/:id` - Get single post
- `POST /posts` - Create post (authenticated)
- `PATCH /posts/:id` - Update post (owner or admin)
- `DELETE /posts/:id` - Delete post (owner or admin)
- `PATCH /posts/:id/publish` - Publish post (admin only)
- `PATCH /posts/:id/unpublish` - Unpublish post (admin only)

## Usage Examples

### Register a User
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}'
```

### Create a Post
```bash
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"title": "My Blog Post", "content": "This is the content"}'
```

### Get Published Posts (Public)
```bash
curl http://localhost:3000/posts?published=true
```

## Roles and Permissions

- **USER**: Can create, edit, delete their own posts
- **ADMIN**: Can do everything users can, plus publish/unpublish any post, and moderate content

## Documentation

Access the Swagger documentation at: `http://localhost:3000/api`

## Development

- `npm run start:dev` - Start development server with hot reload
- `npm run build` - Build the application
- `npm run test` - Run tests
- `npm run lint` - Lint the code

## Learning Outcomes

- Implementing role-based access control in NestJS
- Building public vs protected APIs
- API documentation with Swagger
- Database relationships with TypeORM
- Global exception handling
- Input validation and transformation
