Here's a humanized version of your README:

---

# Bid Project API

Bid Project is a backend API built with Node.js, Express, and MongoDB. It helps manage property requirements, lets users place bids on those properties, and opens up a chat between the user and admin once a bid gets accepted.

---

## What's Under the Hood

- **Node.js + Express.js** for the server
- **MongoDB + Mongoose** for the database
- **JWT** for authentication
- **Joi** for validating incoming requests
- **bcryptjs** for hashing passwords
- **mongoose-delete** for soft deletes (nothing gets permanently wiped)

---

## How the Project is Organized

```text
src/
  app.js                         # Where everything starts
  common/
    db.js                        # Connects to MongoDB
    helper.js                    # Shared utilities and constants
    routes.js                    # Wires up all the routes
    middleware/
      authentication.js          # Handles JWT and admin checks
      error.middleware.js        # Catches and formats errors
      chatAccessGuard.js         # Makes sure only the right people can chat
  auth/                          # Login logic
  user/                          # User model and related files
  admin/requirement/             # Admin's property requirement module
  bid_requirement/               # Everything related to bids
  chat/                          # Chat between users and admins
scripts/
  seed-user-admin-details.js     # Populates the DB with fake users/admins for testing
```

---

## Before You Start

Make sure you have:

- Node.js installed
- pnpm installed
- A MongoDB connection URL handy

---

## Getting Started

```bash
pnpm install
```

Then create a `.env` file in the root of your project and fill it in:

```env
DB_URL=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
RADIUS_IN_KM=5
```

| Variable | What it does |
| --- | --- |
| `DB_URL` | Your MongoDB connection string |
| `PORT` | Which port the server runs on (defaults to `5000`) |
| `JWT_SECRET` | The secret used to sign and verify tokens |
| `JWT_EXPIRES_IN` | How long tokens stay valid (defaults to `1d`) |
| `RADIUS_IN_KM` | How far to search for nearby properties (defaults to `5`) |

---

## Running the API

```bash
pnpm dev
```

Once it's up, you can reach it at:

```
http://localhost:5000
```

Want to check if it's alive?

```http
GET /health
```

---

## Authentication

Most routes are protected. Just attach your token to the request like this:

```http
Authorization: Bearer <token>
```

The token carries the user's `_id`, `name`, `email`, `role`, and `savedLocations`.

---

## API Routes

### Auth

#### Login

```http
POST /auth/login
```

```json
{
  "email": "user@example.com",
  "password": "User@123"
}
```

You'll get back a JWT token, its expiry, and the user's details.

---

### Admin Requirements

> All of these routes require an admin token.

#### List Requirements

```http
GET /admin/requirement
```

Returns all property requirements with their coordinates.

#### Create a Requirement

```http
POST /admin/requirement
```

```json
{
  "property_name": "Office Space",
  "lat": 23.0205,
  "long": 72.5714
}
```

This saves the property with GeoJSON coordinates so it can be searched geographically.

#### Update a Requirement

```http
PUT /admin/requirement/:id
```

```json
{
  "lat": 23.025,
  "long": 72.58
}
```

---

### Bids

#### See Nearby Requirements

```http
GET /bid/nearby-requirement
```

Requires authentication. Uses the logged-in user's saved locations to find property requirements within your configured radius.

#### View Bids

```http
GET /bid/view-bid
```

Requires authentication. Regular users see their own bids; admins see bids placed on their requirements.

#### Place a Bid

```http
POST /bid/nearby-requirement
```

> Note: this route is currently behind the admin middleware in `src/bid_requirement/routes.js` — that might be a bug worth checking.

```json
{
  "id": "requirementObjectId",
  "price": 15000,
  "message": "I am interested in this property."
}
```

A user can only bid once per property.

#### Update a Bid's Status

```http
PUT /bid/update-status
```

Requires an admin token.

```json
{
  "bidId": "bidObjectId",
  "status": "accept"
}
```

Accepted statuses: `accept`, `rejected`, `pending`.

When a bid is accepted, a chat thread is automatically created for that bid — if one doesn't already exist.

---

### Chat

> All chat routes require authentication. Only the bidding user and the requirement's admin can access a conversation, and only for accepted bids.

#### Send a Message

```http
POST /chat/message
```

```json
{
  "bidId": "bidObjectId",
  "propertyId": "requirementObjectId",
  "message": "Hello, I want to discuss this bid."
}
```

#### Get Messages

```http
GET /chat/messages/:bidId/:propertyId
```

Returns the full conversation, sorted by time.

---

## Data Models

### User
- `name`
- `role` — either `admin` or `user`
- `savedLocations` — stored as `lat,long`
- `email`
- `password`

### Requirement
- `createdBy`
- `property_name`
- `lat` and `long`
- `location` — GeoJSON point with a `2dsphere` index for geo queries

### Bid
- `userId`
- `adminId`
- `propertyId`
- `price`
- `message`
- `status` — `accept`, `rejected`, or `pending`

### Chat
- `bidId`
- `senderId`
- `receiverId`
- `propertyId`
- `message`
- `isRead`

---

## Validation Rules

A few things the API enforces:

- Login needs both `email` and `password`
- Latitude must be between `-90` and `90`
- Longitude must be between `-180` and `180`
- MongoDB IDs must be 24-character hex strings
- Bid price must be at least `1`
- Chat messages must include `bidId`, `propertyId`, and `message`

---

## Scripts

```bash
pnpm dev      # Start the server with nodemon (auto-restarts on changes)
pnpm test     # Placeholder — no real tests yet
```

---

## A Few Things Worth Knowing

- The root router currently handles `/admin`, `/auth`, `/bid`, and `/chat`.
- The `src/user` module exists but **isn't mounted** in `src/common/routes.js` — it won't respond to any requests until you add it.
- Soft deletes are enabled on several models, so deleted records stay in the database rather than being permanently removed.
