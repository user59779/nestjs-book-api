# NestJS Book API

A RESTful API for managing a book catalog, built with NestJS, TypeScript, PostgreSQL, Prisma ORM, and Docker.

The project demonstrates backend development fundamentals, including CRUD operations, request validation, filtering, sorting, pagination, database integration, and API documentation with Swagger.

## Features

- Create, retrieve, update, and delete books.
- Search books by title.
- Filter books by author and genre.
- Sort books by title, author, publication year, or creation date.
- Paginate book results.
- Validate incoming request data.
- Handle HTTP errors, including 400 and 404 responses.
- Automatically manage database timestamps.
- Interactive API documentation with Swagger UI.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Node.js | JavaScript runtime |
| NestJS | Backend framework |
| TypeScript | Programming language |
| PostgreSQL | Relational database |
| Prisma ORM | Database access and migrations |
| Docker | Containerization |
| Docker Compose | Local development environment |
| Swagger / OpenAPI | API documentation |
| class-validator | Request validation |
| class-transformer | Data transformation |

## Requirements

Make sure you have installed:

- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)

You do not need to install Node.js or PostgreSQL locally because both the API and database run in Docker containers.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/user59779/nestjs-book-api.git
```

Navigate into the project directory:

```bash
cd nestjs-book-api
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://app:password@db:5432/books?schema=public"
```

This connection string is configured for the PostgreSQL service running inside Docker Compose.

For local development, the credentials are intended only for the development environment.

### 3. Build and start the containers

```bash
docker compose up -d --build
```

This starts two services:

- `api` — NestJS application.
- `db` — PostgreSQL database.

### 4. Apply database migrations

Run:

```bash
docker compose exec api npx prisma migrate deploy
```

This applies the migrations included in the repository to the PostgreSQL database.

### 5. Check running containers

```bash
docker compose ps
```

To view application logs:

```bash
docker compose logs -f api
```

## API Documentation

After starting the application, open Swagger UI:

**<http://localhost:3000/api/docs>**

Swagger provides interactive documentation for all available endpoints and allows you to send HTTP requests directly from your browser.

## API Endpoints

Base URL:

```text
http://localhost:3000/api
```

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/books` | Retrieve all books |
| GET | `/books/:id` | Retrieve a book by ID |
| POST | `/books` | Create a new book |
| PATCH | `/books/:id` | Update an existing book |
| DELETE | `/books/:id` | Delete a book |

## Query Parameters

The `GET /books` endpoint supports the following query parameters:

| Parameter | Description | Example |
| --- | --- | --- |
| `search` | Search by book title | `search=Hobbit` |
| `author` | Filter by author | `author=Tolkien` |
| `genre` | Filter by genre | `genre=Fantasy` |
| `sortBy` | Field used for sorting | `sortBy=title` |
| `sortOrder` | Sorting direction | `sortOrder=asc` |
| `page` | Page number | `page=1` |
| `limit` | Number of books per page | `limit=10` |

Supported sorting fields:

- `title`
- `author`
- `publishedYear`
- `createdAt`

Supported sorting directions:

- `asc`
- `desc`

The default pagination settings are `page=1` and `limit=10`. The maximum allowed page size is 100.

### Example Requests

Retrieve all books:

```http
GET /api/books
```

Search for books:

```http
GET /api/books?search=Hobbit
```

Filter by author and genre:

```http
GET /api/books?author=Tolkien&genre=Fantasy
```

Sort books by title:

```http
GET /api/books?sortBy=title&sortOrder=asc
```

Retrieve the second page:

```http
GET /api/books?page=2&limit=10
```

Combine filtering, sorting, and pagination:

```http
GET /api/books?genre=Fantasy&sortBy=title&sortOrder=asc&page=1&limit=5
```

## Example Request Body

Create a book:

```json
{
  "title": "The Hobbit",
  "author": "J.R.R. Tolkien",
  "genre": "Fantasy",
  "description": "A fantasy adventure novel.",
  "publishedYear": 1937
}
```

Update a book:

```json
{
  "title": "The Lord of the Rings"
}
```

## Example Response

The `GET /api/books` endpoint returns a paginated response:

```json
{
  "data": [
    {
      "id": 1,
      "title": "The Hobbit",
      "author": "J.R.R. Tolkien",
      "genre": "Fantasy",
      "description": "A fantasy adventure novel.",
      "publishedYear": 1937,
      "createdAt": "2026-12-16T10:00:00.000Z",
      "updatedAt": "2026-12-16T10:00:00.000Z"
    }
  ],
  "meta": {
    "total": 1,
    "page": 1,
    "limit": 10,
    "totalPages": 1
  }
}
```

## Stopping the Application

Stop the containers:

```bash
docker compose stop
```

Start them again:

```bash
docker compose up -d
```

To stop and remove the containers and network:

```bash
docker compose down
```

The PostgreSQL data is stored in a Docker volume and is preserved when using the commands above.

**Do not use `docker compose down -v` if you want to keep your database data.**

## Project Structure

```text
nestjs-book-api/
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── src/
│   ├── books/
│   │   ├── dto/
│   │   │   ├── create-book.dto.ts
│   │   │   ├── update-book.dto.ts
│   │   │   ├── book-query.dto.ts
│   │   │   ├── book-response.dto.ts
│   │   │   ├── pagination-meta.dto.ts
│   │   │   └── paginated-books-response.dto.ts
│   │   ├── books.controller.ts
│   │   ├── books.service.ts
│   │   └── books.module.ts
│   ├── prisma/
│   │   ├── prisma.module.ts
│   │   └── prisma.service.ts
│   ├── app.module.ts
│   └── main.ts
├── .dockerignore
├── .env
├── .gitignore
├── Dockerfile
├── compose.yaml
├── package.json
├── prisma.config.ts
└── README.md
```

## License

This project was created for educational purposes and as part of a developer portfolio.
