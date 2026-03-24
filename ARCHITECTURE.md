# Stock Portfolio Tracker — Architecture Blueprint

## Core System Rules (Locked)

1. No fractional shares allowed.
2. Starting virtual balance = 100000.
3. Stock symbols must always be stored in UPPERCASE.
4. Profit/Loss is NEVER stored in the database. It is calculated dynamically.
5. All monetary values must be rounded to 2 decimal places before saving.

---

## Global API Response Format

### Success Response
{
  "success": true,
  "message": "Optional message",
  "data": {}
}

### Error Response
{
  "success": false,
  "message": "Error message"
}

---

## Route Prefix

All routes must start with:

/api/

---

## Authentication Routes

### POST /api/auth/register

Request:
{
  "username": "string",
  "email": "string",
  "password": "string"
}

Response:
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "jwt_token",
    "user": {
      "id": "userId",
      "username": "string",
      "email": "string",
      "virtualBalance": 100000
    }
  }
}

---

### POST /api/auth/login

Request:
{
  "email": "string",
  "password": "string"
}

Response:
Same structure as register.

---

### GET /api/auth/me (Protected)

Headers:
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "id": "userId",
    "username": "string",
    "email": "string",
    "virtualBalance": 95000
  }
}

---

## Stock Routes

### GET /api/stocks/quote/:symbol

Response:
{
  "success": true,
  "data": {
    "symbol": "AAPL",
    "currentPrice": 182.45,
    "change": 1.23,
    "percentChange": 0.68
  }
}

---

## Portfolio Routes

### GET /api/portfolio (Protected)

Response:
{
  "success": true,
  "data": {
    "virtualBalance": 92000,
    "holdings": [
      {
        "symbol": "AAPL",
        "quantity": 10,
        "averageBuyPrice": 150,
        "currentPrice": 182.45,
        "profitLoss": 324.5
      }
    ],
    "totalPortfolioValue": 110324.5
  }
}

---

### POST /api/portfolio/buy (Protected)

Request:
{
  "symbol": "AAPL",
  "quantity": 5
}

Response:
{
  "success": true,
  "message": "Stock purchased successfully",
  "data": {
    "updatedBalance": 90000,
    "symbol": "AAPL",
    "quantityOwned": 15,
    "averageBuyPrice": 160
  }
}

---

### POST /api/portfolio/sell (Protected)

Request:
{
  "symbol": "AAPL",
  "quantity": 5
}

Response:
{
  "success": true,
  "message": "Stock sold successfully",
  "data": {
    "updatedBalance": 95000,
    "symbol": "AAPL",
    "quantityRemaining": 10
  }
}

---

## Transaction Routes

### GET /api/transactions (Protected)

Response:
{
  "success": true,
  "data": [
    {
      "symbol": "AAPL",
      "type": "BUY",
      "quantity": 5,
      "priceAtTime": 150,
      "totalAmount": 750,
      "balanceBefore": 100000,
      "balanceAfter": 99250,
      "timestamp": "ISODate"
    }
  ]
}

---

## Field Naming Rules (Non-Negotiable)

- virtualBalance
- averageBuyPrice
- currentPrice
- profitLoss
- totalPortfolioValue
- priceAtTime
- totalAmount
- balanceBefore
- balanceAfter
- quantityRemaining

No renaming allowed.