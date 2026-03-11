# Tejaswi Engineering Works

A modern full-stack web application for Tejaswi Engineering Works - a mechanical engineering workshop specializing in precision manufacturing products and services.

## Project Overview

Tejaswi Engineering Works is a mechanical engineering workshop that provides high-quality products and services including:
- **Fasteners** - Various types of bolts, screws, and fastening solutions
- **Fixtures** - Custom-designed and manufactured fixtures
- **Rotary Table** - Precision rotary tables for machining
- **Dowel Pins** - High-precision dowel pins for alignment and assembly
- **Custom Engineering Solutions** - Bespoke mechanical engineering services

## Tech Stack

### Frontend
- **React.js** - Modern UI library
- **CSS3** - Responsive styling with modern design patterns
- **React Router** - Client-side routing
- **Fetch API** - HTTP client for API communication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **REST API** - RESTful API design

## Project Structure

```
Tejaswi-Engineering-Works/
├── client/                 # React frontend application
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── README.md
├── server/                 # Node.js backend server
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── package.json
│   └── server.js
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Setup

#### Frontend Setup
```bash
cd client
npm install
npm start
```

#### Backend Setup
```bash
cd server
npm install
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Features

- **Product Catalog** - Browse all mechanical products
- **Service Offerings** - Detailed information about engineering services
- **Product Details** - Comprehensive specifications and information
- **Contact & Inquiry** - Get in touch with the workshop
- **Responsive Design** - Works seamlessly on all devices

## API Documentation

### Products Endpoint
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `GET /api/products/category/:category` - Get products by category

### Services Endpoint
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get service details

## License

All rights reserved © 2026 Tejaswi Engineering Works
