# EventHive – Event & Ticket Booking API

A REST API for managing events, booking tickets, and handling user authentication with role-based access control.

## Technologies

- Node.js & Express.js
- TypeScript
- PostgreSQL
- JWT Authentication
- bcrypt
- Zod

## Features

- User registration and login
- Role-based authorization
- Create, update and delete events
- Browse and search events
- Book and cancel tickets
- Manage available seats
- Secure password hashing
- Centralized error handling



Create a `.env` file:

```env
PORT=5000
DATABASE_URL=your_database_url
DATABASE_SSL=true
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1h
```

## Run Project



=

## API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/v1/auth/signup` | Public |
| POST | `/api/v1/auth/login` | Public |
| POST | `/api/v1/events` | Organizer |
| GET | `/api/v1/events` | Public |
| GET | `/api/v1/events/:id` | Public |
| PATCH | `/api/v1/events/:id` | Event Owner |
| DELETE | `/api/v1/events/:id` | Event Owner |
| POST | `/api/v1/bookings` | Authenticated |
| GET | `/api/v1/bookings` | Authenticated |
| PATCH | `/api/v1/bookings/:id/cancel` | Booking Owner |

## Deployment

**Live API:** `https://eventhive-api-wine.vercel.app/`

**GitHub:** `https://github.com/jihadhosenp-gif/eventhive-api`

## Interview Video

`https://drive.google.com/file/d/1fcrXYpiSI1Oes0QGITVm_N8jzdTd_T-z/view?usp=sharing&t=20.311`


`https://drive.google.com/file/d/11Dyuo_dPeCYaUCQD79btMDJyiBcenCRM/view?usp=sharing&t=28.536`

## Author

EventHive – Assignment 2