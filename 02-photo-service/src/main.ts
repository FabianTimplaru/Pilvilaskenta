import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Photo Service API')
    .setDescription(`
## Overview

Photo Service is a RESTful API developed using NestJS, TypeScript,
TypeORM and MySQL. The API provides functionality for managing users,
user profiles, photos and categories.

## Core functionality

- User and profile management through integrated CRUD operations.
- Photo management with ownership-based access control.
- Category creation, retrieval, updating and deletion.
- Association of photos with one or multiple categories.
- Relational database management using TypeORM.
- JWT-based user authentication.
- Interactive API documentation using Swagger and OpenAPI.

## Authentication and authorization

The API uses JWT-based authentication. User passwords are securely
hashed using bcrypt before being stored in the database.

Access to protected endpoints requires a valid JWT access token,
which is obtained through the \`POST /login\` endpoint.

### Authentication in Swagger UI

1. Log in using your email address as your username and your password.
2. Copy the access token returned in the response.
3. Click the **Authorize** button in Swagger UI.
4. Enter the JWT access token and confirm authorization.

## Photo ownership and access control

All photo-related endpoints require JWT authentication.
Access to photos is restricted based on the ownership of the
authenticated user.

- Users can only create photos associated with their own account.
- Users can only retrieve, update and delete their own photos.
- Retrieving, updating or deleting another user's photo returns
  **404 Not Found**.
- Creating a photo using another existing user's email address
  returns **403 Forbidden**.
- Photo ownership cannot be transferred through update operations.

Ownership-based authorization prevents users from accessing or
modifying photos belonging to other users.

## Database relationships

The database consists of users, user profiles, photos, categories
and a junction table connecting photos and categories.

- **User – Profile:** One-to-One.
- **User – Photo:** One-to-Many.
- **Photo – Category:** Many-to-Many.

User profiles are managed through the Users API.
Relationships between photos and categories are managed through
the Photos API.

Categories can be deleted even when photos are assigned to them. Affected photos retain their remaining categories or become uncategorized.

## System initialization

The first user is created through the
\`POST /users/initialize\` endpoint.

Initialization requires a valid initialization secret provided
through the \`x-init-secret\` request header.

The initialization endpoint can only be used when the users
table is empty.

Neither system initialization nor user login requires a JWT
access token.

## Data validation and error handling

Incoming request data is validated using Data Transfer Objects
(DTOs) and NestJS's global ValidationPipe.

Invalid input, unknown properties and malformed UUID identifiers
are rejected with appropriate HTTP error responses.

### HTTP status codes

| Status code | Description |
| --- | --- |
| 200 OK | Successful retrieval, update or login. |
| 201 Created | Resource successfully created. |
| 204 No Content | Resource successfully deleted. |
| 400 Bad Request | Invalid input or request parameters. |
| 401 Unauthorized | Missing, invalid or expired authentication credentials. |
| 403 Forbidden | Insufficient permissions to perform the requested operation. |
| 404 Not Found | Resource does not exist or is inaccessible to the user. |
| 409 Conflict | Duplicate value or resource dependency conflict. |

Passwords and password hashes are excluded from API responses.

## Technology stack

- NestJS
- TypeScript
- Node.js
- TypeORM
- MySQL
- Docker
- Passport.js
- JSON Web Token (JWT)
- bcrypt
- Class Validator
- Swagger / OpenAPI

## Project information

| Property | Details |
| --- | --- |
| Institution | LAB University of Applied Sciences |
| Degree programme | Information and Communication Technology |
| Degree | Bachelor of Engineering (BEng) |
| Course | Cloud Computing (Pilvilaskenta) |
| Assignment | 02b Photo Service |
| Developer | Fabian Timplaru |
| API version | 1.0.0 |

[Source code on GitHub](https://github.com/FabianTimplaru/Pilvilaskenta/tree/main/02-photo-service)
`)
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config, {
    autoTagControllers: false,
  });

  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
