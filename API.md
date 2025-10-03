# Event Management Platform API Documentation

## Authentication

### Register
```http
POST /api/auth/register
```

**Request Body**
```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "role": "organizer|attendee|vendor|sponsor|admin"
}
```

**Response**
```json
{
  "message": "User created successfully",
  "user": {
    "id": "string",
    "name": "string",
    "email": "string",
    "role": "string"
  }
}
```

### Login
```http
POST /api/auth/login
```

**Request Body**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response**
```json
{
  "message": "Login successful",
  "user": {
    "id": "string",
    "name": "string",
    "email": "string",
    "role": "string"
  }
}
```

### Logout
```http
POST /api/auth/logout
```

**Response**
```json
{
  "message": "Logout successful"
}
```

### Get Current User
```http
GET /api/auth/me
```

**Response**
```json
{
  "user": {
    "id": "string",
    "name": "string",
    "email": "string",
    "role": "string",
    "createdAt": "date",
    "updatedAt": "date"
  }
}
```

## Events

### Get All Events
```http
GET /api/events
```

**Response**
```json
[
  {
    "id": "string",
    "title": "string",
    "description": "string",
    "startDate": "date",
    "endDate": "date",
    "venue": "string",
    "capacity": "number",
    "organizerId": "string",
    "budget": "number",
    "status": "draft|published|cancelled|completed",
    "imageUrl": "string",
    "createdAt": "date",
    "updatedAt": "date"
  }
]
```

### Create Event (Organizer only)
```http
POST /api/events
```

**Request Body**
```json
{
  "title": "string",
  "description": "string",
  "startDate": "date",
  "endDate": "date",
  "venue": "string",
  "capacity": "number",
  "budget": "number",
  "imageUrl": "string"
}
```

**Response**
```json
{
  "id": "string",
  "title": "string",
  "description": "string",
  "startDate": "date",
  "endDate": "date",
  "venue": "string",
  "capacity": "number",
  "organizerId": "string",
  "budget": "number",
  "status": "draft",
  "imageUrl": "string",
  "createdAt": "date",
  "updatedAt": "date"
}
```

### Get Event by ID
```http
GET /api/events/{id}
```

**Response**
```json
{
  "id": "string",
  "title": "string",
  "description": "string",
  "startDate": "date",
  "endDate": "date",
  "venue": "string",
  "capacity": "number",
  "organizerId": "string",
  "budget": "number",
  "status": "string",
  "imageUrl": "string",
  "createdAt": "date",
  "updatedAt": "date"
}
```

### Update Event (Organizer only)
```http
PUT /api/events/{id}
```

**Request Body**
```json
{
  "title": "string",
  "description": "string",
  "startDate": "date",
  "endDate": "date",
  "venue": "string",
  "capacity": "number",
  "budget": "number",
  "status": "draft|published|cancelled|completed",
  "imageUrl": "string"
}
```

**Response**
```json
{
  "id": "string",
  "title": "string",
  "description": "string",
  "startDate": "date",
  "endDate": "date",
  "venue": "string",
  "capacity": "number",
  "organizerId": "string",
  "budget": "number",
  "status": "string",
  "imageUrl": "string",
  "createdAt": "date",
  "updatedAt": "date"
}
```

### Delete Event (Organizer only)
```http
DELETE /api/events/{id}
```

**Response**
```json
{
  "message": "Event deleted successfully"
}
```

## Real-time Updates

### Server-Sent Events
```http
GET /api/sse
```

**Response**
```
data: {"type": "eventChange", "data": {...}}
data: {"type": "bookingChange", "data": {...}}
data: {"type": "heartbeat"}
```

## Error Responses

All API endpoints return appropriate HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `500`: Internal Server Error

Error responses follow this format:
```json
{
  "message": "Error description"
}
```