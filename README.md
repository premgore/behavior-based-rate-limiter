#  Behavior-Based API Rate Limiter

## Overview

This project implements an **intelligent, behavior-based API rate limiter** that dynamically adjusts request limits based on user activity patterns instead of using static thresholds.

Unlike traditional rate limiters, this system:

* Learns request behavior
* Calculates risk scores in real time
* Applies adaptive rate limits
* Handles system failures gracefully

---

##  Problem

Traditional rate limiting (e.g., 100 requests/min) is:

* Static
* Easy to bypass by bots
* Ineffective against burst traffic and abuse patterns

---

## Solution

A **dynamic rate limiting system** that:

1. Tracks user behavior (requests, patterns)
2. Computes a **risk score**
3. Adjusts rate limits dynamically
4. Blocks or throttles suspicious activity

---

##  Key Features

* ⚡ Sliding Window Rate Limiting (Redis-based)
*  Behavior Analysis Engine
*  Risk Scoring System
*  Adaptive Rate Limits
*  Fallback Mechanism (works even if Redis fails)
*  Real-time request monitoring

---

## Architecture

Client → Express Middleware → Behavior Engine → Risk Engine → Limiter → Response
                  ↓
                Redis (Primary Store)
                ↓
              Fallback (In-Memory Store)

---

## Tech Stack

* Node.js
* Express.js
* Redis
* JavaScript (ES6)

---

## Project Structure

```
src/
 ├── config/
 ├── middleware/
 ├── services/
 ├── utils/
 ├── routes/
 └── app.js
```

---

## ▶️ How to Run

### 1. Install dependencies

```
npm install
```

### 2. Start Redis

```
redis-server
```

### 3. Run the server

```
node src/app.js
```

### 4. Test API

```
curl http://localhost:3000
```

---

##  Stress Test

```
for i in {1..150}; do curl -s http://localhost:3000 > /dev/null; done
```

Expected:

* Requests allowed initially
* Then throttled
* Eventually blocked (HTTP 429)

---

## Fault Tolerance

If Redis is unavailable:

* System switches to in-memory fallback
* API continues functioning without crashing

---

## Future Improvements

* Machine learning-based anomaly detection
* IP reputation & blacklist system
* Geo-location based filtering
* Real-time dashboard (Grafana/Prometheus)
* Distributed rate limiting across multiple servers

---

##  Author

Prem Bhausaheb Gore

---

##  Note

This project is inspired by real-world API protection systems used in production environments.
