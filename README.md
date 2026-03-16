# Auth System 🛡️

A robust, secure authentication system built with Node.js, Express, and MongoDB. This project implements a comprehensive token-based authentication flow, complete with session management, secure cookie handling, and cryptographic hashing.

## ✨ Features
- **User Registration & Login** with secure SHA-256 password hashing.
- **JWT-Based Authentication** using short-lived Access Tokens and long-lived Refresh Tokens.
- **Session Tracking** storing user's IP, User-Agent, and token hashes in the DB.
- **Secure Cookies** for Refresh Token storage (`HttpOnly`, `Secure`, `SameSite=strict`).
- **Token Revocation** using endpoints for standard Logout and "Logout All Devices".
- **OTP-Based Authentication** *(Coming soon / In Development)*.

## 📖 How the Authentication System Works?

When a user logs in or registers:
1. The server verifies credentials or registers the new user in the database.
2. A **Refresh Token** (long-lived) and an **Access Token** (short-lived) are generated.
3. The Refresh Token is hashed and stored in the database within a `Session` record, capturing device metadata (IP address and User Agent).
4. The Access Token is returned in the API response data, while the Refresh Token is securely attached as an `HttpOnly` cookie.

### Access Token
Access Tokens are short-lived JSON Web Tokens (JWTs) valid for **15 minutes**.
- They are used to authenticate requests to protected API endpoints.
- The client typically stores this token in memory for security purposes.
- Including the token in the `Authorization: Bearer <token>` header grants access to routes like `/api/auth/me`.

### Refresh Token
Refresh Tokens are long-lived JWTs valid for **7 days**.
- They are used to request newly generated Access Tokens without requiring the user to re-authenticate.
- It is stored in a secure, `HttpOnly`, `Strict` cookie, preventing malicious XSS (Cross-Site Scripting) attacks from accessing it.
- A cryptographic hash of the Refresh Token is securely stored in the database. When the `/refresh` endpoint is hit, the hashed cookie is matched against active, unrevoked database sessions.

### OTP Based Authentication
*(Note: Expected in future updates)*
One-Time Password (OTP) authentication adds a robust layer of flexibility or secondary verification.
- **Registration/Login:** Users verify their emails or phone numbers using a short-lived random code.
- **Passwordless Flow:** Users can bypass standard passwords and authenticate purely via an emailed or SMS-delivered secure OTP.

## 🚀 API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Register a new user and start a session | No |
| `POST` | `/api/auth/login` | Login an existing user and start a session | No |
| `GET` | `/api/auth/me` | Get the currently authenticated user's details | Yes (Access Token) |
| `POST` | `/api/auth/refresh` | Obtain a new Access Token using the Refresh Token | Yes (Cookie) |
| `POST` | `/api/auth/logout` | Revoke the current active session | Yes (Cookie) |
| `POST` | `/api/auth/logout-all`| Revoke all active sessions for the user across all devices | Yes (Cookie) |

## 🛠️ Tech Stack & Security Decisions

- **Express.js & MongoDB (Mongoose):** Foundation of the RESTful API context.
- **Crypto (SHA-256):** Used to irreversibly hash passwords and store refresh tokens out-of-band contextually.
- **JSON Web Tokens (JWT):** Utilized for fast and stateless authorization decoding.
- **Database Session Model:** Allows for explicit token invalidation (e.g., forcing logouts on stolen devices).
