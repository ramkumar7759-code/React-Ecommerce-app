# REST API Documentation - Node.js Backend
## RAM's Store E-Commerce Application

---

## 📋 Table of Contents
1. [Base URL](#base-url)
2. [Authentication APIs](#authentication-apis)
3. [Product APIs](#product-apis)
4. [Cart APIs](#cart-apis)
5. [Order & Checkout APIs](#order--checkout-apis)
6. [Contact APIs](#contact-apis)
7. [Admin APIs](#admin-apis)
8. [Error Responses](#error-responses)

---

## Base URL
```
http://localhost:5000/api
```

---

## 🔐 Authentication APIs

### 1. User Registration
**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+91 9876543210"
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91 9876543210",
    "role": "user",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "message": "Email already exists"
}
```

---

### 2. User Login
**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### 3. Admin Login
**Endpoint:** `POST /auth/admin-login`

**Request Body:**
```json
{
  "email": "admin@ramsstore.com",
  "password": "adminPassword123"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Admin login successful",
  "user": {
    "id": 1,
    "name": "Admin",
    "email": "admin@ramsstore.com",
    "role": "admin"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### 4. Logout
**Endpoint:** `POST /auth/logout`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### 5. Get Current User
**Endpoint:** `GET /auth/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "phone": "+91 9876543210"
  }
}
```

---

### 6. Verify Token
**Endpoint:** `POST /auth/verify-token`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Token is valid",
  "user": {
    "id": 1,
    "name": "John Doe",
    "role": "user"
  }
}
```

---

## 📦 Product APIs

### 1. Get All Products
**Endpoint:** `GET /products`

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `category` (optional): Filter by category
- `sort` (optional): Sort by 'price', 'name', 'newest' (default: 'newest')

**Example:**
```
GET /products?page=1&limit=10&category=Electronics&sort=price
```

**Response (Success - 200):**
```json
{
  "success": true,
  "total": 50,
  "page": 1,
  "limit": 10,
  "pages": 5,
  "products": [
    {
      "id": 1,
      "name": "Nike Shoes",
      "price": 3000,
      "desc": "Premium running shoes with cushioning technology for maximum comfort and support during workouts.",
      "category": "Shoes",
      "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
      "stock": 50,
      "rating": 4.5,
      "reviews": 25
    },
    {
      "id": 2,
      "name": "Apple Watch",
      "price": 25000,
      "desc": "Advanced smartwatch with health tracking, notifications, and seamless iPhone integration.",
      "category": "Watches",
      "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
      "stock": 20,
      "rating": 4.8,
      "reviews": 45
    }
  ]
}
```

---

### 2. Get Product by ID
**Endpoint:** `GET /products/:id`

**Response (Success - 200):**
```json
{
  "success": true,
  "product": {
    "id": 1,
    "name": "Nike Shoes",
    "price": 3000,
    "desc": "Premium running shoes with cushioning technology for maximum comfort and support during workouts.",
    "category": "Shoes",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    "stock": 50,
    "rating": 4.5,
    "reviews": 25,
    "specifications": {
      "material": "Mesh and Synthetic",
      "size": "6-13",
      "color": "Black, White, Blue"
    }
  }
}
```

---

### 3. Search Products
**Endpoint:** `GET /products/search`

**Query Parameters:**
- `q` (required): Search query

**Example:**
```
GET /products/search?q=laptop
```

**Response (Success - 200):**
```json
{
  "success": true,
  "results": [
    {
      "id": 6,
      "name": "Gaming Laptop",
      "price": 60000,
      "desc": "High-performance gaming laptop with RTX graphics and 144Hz refresh rate display.",
      "category": "Electronics",
      "img": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    }
  ]
}
```

---

### 4. Get Featured Products
**Endpoint:** `GET /products/featured`

**Query Parameters:**
- `limit` (optional): Number of featured products (default: 6)

**Response (Success - 200):**
```json
{
  "success": true,
  "products": [
    {
      "id": 1,
      "name": "Nike Shoes",
      "price": 3000,
      "category": "Shoes",
      "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    }
  ]
}
```

---

### 5. Get Products by Category
**Endpoint:** `GET /products/category/:category`

**Response (Success - 200):**
```json
{
  "success": true,
  "category": "Electronics",
  "products": [
    {
      "id": 6,
      "name": "Gaming Laptop",
      "price": 60000,
      "category": "Electronics",
      "img": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    }
  ]
}
```

---

## 🛒 Cart APIs

### 1. Add to Cart
**Endpoint:** `POST /cart/add`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "productId": 1,
  "quantity": 2
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "Product added to cart successfully",
  "cart": {
    "id": 1,
    "userId": 1,
    "items": [
      {
        "productId": 1,
        "name": "Nike Shoes",
        "price": 3000,
        "quantity": 2,
        "total": 6000
      }
    ],
    "cartTotal": 6000,
    "itemCount": 2
  }
}
```

---

### 2. Get Cart
**Endpoint:** `GET /cart`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "cart": {
    "id": 1,
    "userId": 1,
    "items": [
      {
        "productId": 1,
        "name": "Nike Shoes",
        "price": 3000,
        "quantity": 2,
        "total": 6000,
        "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
      },
      {
        "productId": 2,
        "name": "Apple Watch",
        "price": 25000,
        "quantity": 1,
        "total": 25000,
        "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
      }
    ],
    "cartTotal": 31000,
    "itemCount": 3
  }
}
```

---

### 3. Update Cart Item
**Endpoint:** `PUT /cart/:productId`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "quantity": 5
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Cart updated successfully",
  "cart": {
    "id": 1,
    "userId": 1,
    "cartTotal": 50000,
    "itemCount": 6
  }
}
```

---

### 4. Remove from Cart
**Endpoint:** `DELETE /cart/:productId`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Product removed from cart successfully",
  "cart": {
    "id": 1,
    "userId": 1,
    "cartTotal": 31000,
    "itemCount": 2
  }
}
```

---

### 5. Clear Cart
**Endpoint:** `DELETE /cart`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Cart cleared successfully",
  "cart": {
    "id": 1,
    "userId": 1,
    "items": [],
    "cartTotal": 0,
    "itemCount": 0
  }
}
```

---

## 🛍️ Order & Checkout APIs

### 1. Create Order
**Endpoint:** `POST /orders/create`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "shippingAddress": {
    "fullName": "John Doe",
    "phoneNumber": "+91 9876543210",
    "address": "123 Main Street",
    "city": "New York",
    "state": "NY",
    "postalCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "card",
  "items": [
    {
      "productId": 1,
      "quantity": 2,
      "price": 3000
    }
  ]
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "Order created successfully",
  "order": {
    "id": "ORD-001-2024",
    "userId": 1,
    "items": [
      {
        "productId": 1,
        "name": "Nike Shoes",
        "quantity": 2,
        "price": 3000,
        "total": 6000
      }
    ],
    "shippingAddress": {
      "fullName": "John Doe",
      "phoneNumber": "+91 9876543210",
      "address": "123 Main Street",
      "city": "New York",
      "state": "NY",
      "postalCode": "10001",
      "country": "USA"
    },
    "orderTotal": 6000,
    "paymentMethod": "card",
    "status": "pending",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 2. Process Payment
**Endpoint:** `POST /orders/:orderId/payment`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body (Credit/Debit Card):**
```json
{
  "paymentMethod": "card",
  "cardData": {
    "cardName": "John Doe",
    "cardNumber": "4111111111111111",
    "cardExpiry": "12/25",
    "cardCvv": "123"
  }
}
```

**Request Body (UPI):**
```json
{
  "paymentMethod": "upi",
  "upiData": {
    "upiId": "john@bank"
  }
}
```

**Request Body (Net Banking):**
```json
{
  "paymentMethod": "netbanking",
  "bankData": {
    "bankName": "SBI",
    "username": "johndoe"
  }
}
```

**Request Body (Cash on Delivery):**
```json
{
  "paymentMethod": "cod"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Payment processed successfully",
  "order": {
    "id": "ORD-001-2024",
    "status": "confirmed",
    "paymentStatus": "completed",
    "paymentMethod": "card",
    "orderTotal": 6000,
    "estimatedDelivery": "2024-01-20T10:30:00Z"
  },
  "transactionId": "TXN-12345-67890"
}
```

---

### 3. Get Order Details
**Endpoint:** `GET /orders/:orderId`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "order": {
    "id": "ORD-001-2024",
    "userId": 1,
    "items": [
      {
        "productId": 1,
        "name": "Nike Shoes",
        "quantity": 2,
        "price": 3000,
        "total": 6000
      }
    ],
    "orderTotal": 6000,
    "status": "confirmed",
    "paymentStatus": "completed",
    "shippingAddress": {
      "fullName": "John Doe",
      "phoneNumber": "+91 9876543210",
      "address": "123 Main Street",
      "city": "New York",
      "state": "NY",
      "postalCode": "10001"
    },
    "trackingNumber": "TRACK-12345-67890",
    "estimatedDelivery": "2024-01-20T10:30:00Z",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 4. Get Order History
**Endpoint:** `GET /orders`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `status` (optional): Filter by order status (pending, confirmed, shipped, delivered, cancelled)

**Response (Success - 200):**
```json
{
  "success": true,
  "total": 5,
  "page": 1,
  "limit": 10,
  "orders": [
    {
      "id": "ORD-001-2024",
      "status": "delivered",
      "orderTotal": 6000,
      "createdAt": "2024-01-15T10:30:00Z",
      "itemCount": 2
    },
    {
      "id": "ORD-002-2024",
      "status": "shipped",
      "orderTotal": 25000,
      "createdAt": "2024-01-16T10:30:00Z",
      "itemCount": 1
    }
  ]
}
```

---

### 5. Update Order Status
**Endpoint:** `PUT /orders/:orderId/status`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "shipped",
  "trackingNumber": "TRACK-12345-67890"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Order status updated successfully",
  "order": {
    "id": "ORD-001-2024",
    "status": "shipped",
    "trackingNumber": "TRACK-12345-67890"
  }
}
```

---

### 6. Cancel Order
**Endpoint:** `PUT /orders/:orderId/cancel`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "reason": "Changed my mind"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Order cancelled successfully",
  "order": {
    "id": "ORD-001-2024",
    "status": "cancelled",
    "refundStatus": "initiated"
  }
}
```

---

## 📧 Contact APIs

### 1. Submit Contact Form
**Endpoint:** `POST /contact/submit`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "I have a question about your products."
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "Your message has been sent successfully. We'll respond within 24 hours.",
  "contact": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "message": "I have a question about your products.",
    "status": "new",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 2. Get Contact Messages (Admin)
**Endpoint:** `GET /contact/messages`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page
- `status` (optional): Filter by status (new, replied, resolved)

**Response (Success - 200):**
```json
{
  "success": true,
  "total": 10,
  "messages": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "message": "I have a question about your products.",
      "status": "new",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### 3. Reply to Contact Message (Admin)
**Endpoint:** `POST /contact/messages/:messageId/reply`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "reply": "Thank you for contacting us. We'll get back to you soon."
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Reply sent successfully",
  "contact": {
    "id": 1,
    "status": "replied",
    "reply": "Thank you for contacting us. We'll get back to you soon.",
    "repliedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

## 👨‍💼 Admin APIs

### 1. Get Dashboard Statistics
**Endpoint:** `GET /admin/dashboard`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "dashboard": {
    "totalOrders": 150,
    "totalRevenue": 2500000,
    "totalProducts": 50,
    "totalUsers": 200,
    "pendingOrders": 25,
    "recentOrders": [
      {
        "id": "ORD-001-2024",
        "customerName": "John Doe",
        "amount": 6000,
        "status": "confirmed",
        "createdAt": "2024-01-15T10:30:00Z"
      }
    ]
  }
}
```

---

### 2. Add Product
**Endpoint:** `POST /admin/products`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "New Product",
  "price": 5000,
  "desc": "Product description here",
  "category": "Electronics",
  "stock": 100,
  "img": "https://example.com/image.jpg",
  "specifications": {
    "material": "Aluminum",
    "color": "Black"
  }
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "Product added successfully",
  "product": {
    "id": 17,
    "name": "New Product",
    "price": 5000,
    "category": "Electronics",
    "stock": 100,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 3. Update Product
**Endpoint:** `PUT /admin/products/:productId`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Updated Product",
  "price": 5500,
  "stock": 80
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Product updated successfully",
  "product": {
    "id": 17,
    "name": "Updated Product",
    "price": 5500,
    "stock": 80,
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 4. Delete Product
**Endpoint:** `DELETE /admin/products/:productId`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

---

### 5. Get All Users
**Endpoint:** `GET /admin/users`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page
- `role` (optional): Filter by role (user, admin)

**Response (Success - 200):**
```json
{
  "success": true,
  "total": 200,
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "phone": "+91 9876543210",
      "createdAt": "2024-01-15T10:30:00Z",
      "totalOrders": 5
    }
  ]
}
```

---

### 6. Delete User
**Endpoint:** `DELETE /admin/users/:userId`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

### 7. Get All Orders (Admin)
**Endpoint:** `GET /admin/orders`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page
- `status` (optional): Filter by order status

**Response (Success - 200):**
```json
{
  "success": true,
  "total": 150,
  "orders": [
    {
      "id": "ORD-001-2024",
      "customerName": "John Doe",
      "email": "john@example.com",
      "amount": 6000,
      "status": "confirmed",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### 8. Get Inventory Report
**Endpoint:** `GET /admin/inventory`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "inventory": [
    {
      "id": 1,
      "name": "Nike Shoes",
      "category": "Shoes",
      "stock": 50,
      "price": 3000,
      "status": "in-stock"
    },
    {
      "id": 2,
      "name": "Apple Watch",
      "category": "Watches",
      "stock": 5,
      "price": 25000,
      "status": "low-stock"
    }
  ]
}
```

---

### 9. Update Inventory
**Endpoint:** `PUT /admin/inventory/:productId`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "stock": 75,
  "status": "in-stock"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Inventory updated successfully",
  "inventory": {
    "productId": 1,
    "stock": 75,
    "status": "in-stock",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 10. Get Sales Report
**Endpoint:** `GET /admin/reports/sales`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `startDate` (optional): Start date (YYYY-MM-DD)
- `endDate` (optional): End date (YYYY-MM-DD)
- `groupBy` (optional): Group by 'day', 'week', 'month' (default: 'day')

**Response (Success - 200):**
```json
{
  "success": true,
  "report": {
    "totalSales": 2500000,
    "totalOrders": 150,
    "averageOrderValue": 16667,
    "salesData": [
      {
        "date": "2024-01-15",
        "sales": 150000,
        "orders": 10,
        "revenue": 150000
      }
    ]
  }
}
```

---

## ❌ Error Responses

### 400 - Bad Request
```json
{
  "success": false,
  "message": "Invalid input data",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

### 401 - Unauthorized
```json
{
  "success": false,
  "message": "Unauthorized. Please login first."
}
```

### 403 - Forbidden
```json
{
  "success": false,
  "message": "Access denied. Admin privileges required."
}
```

### 404 - Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 409 - Conflict
```json
{
  "success": false,
  "message": "Email already exists"
}
```

### 500 - Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error",
  "error": "Error details (only in development)"
}
```

---

## 🔒 Authentication
- Use JWT tokens for authentication
- Include token in Authorization header as: `Authorization: Bearer <token>`
- Tokens expire after 24 hours
- Implement refresh token mechanism

---

## 📝 Database Schema Requirements

### Users Table
```sql
- id (Primary Key)
- name
- email (Unique)
- password (hashed)
- phone
- role (user, admin)
- createdAt
- updatedAt
```

### Products Table
```sql
- id (Primary Key)
- name
- price
- description
- category
- image
- stock
- rating
- reviews
- specifications (JSON)
- createdAt
- updatedAt
```

### Cart Table
```sql
- id (Primary Key)
- userId (Foreign Key)
- productId (Foreign Key)
- quantity
- createdAt
- updatedAt
```

### Orders Table
```sql
- id (Primary Key)
- userId (Foreign Key)
- orderNumber (Unique)
- totalAmount
- status
- paymentStatus
- paymentMethod
- shippingAddress (JSON)
- trackingNumber
- estimatedDelivery
- createdAt
- updatedAt
```

### OrderItems Table
```sql
- id (Primary Key)
- orderId (Foreign Key)
- productId (Foreign Key)
- quantity
- price
- createdAt
```

### Contacts Table
```sql
- id (Primary Key)
- name
- email
- message
- status (new, replied, resolved)
- reply
- createdAt
- repliedAt
```

---

## 🚀 Implementation Tips

1. **Validation**: Validate all input data on the backend
2. **Security**: Use bcrypt for password hashing, JWT for authentication
3. **CORS**: Enable CORS for frontend domain
4. **Rate Limiting**: Implement rate limiting to prevent abuse
5. **Logging**: Log all API requests and errors
6. **Testing**: Write unit and integration tests
7. **Pagination**: Implement pagination for list endpoints
8. **Caching**: Use Redis for caching frequently accessed data
9. **Error Handling**: Implement comprehensive error handling
10. **Documentation**: Keep API documentation updated

---

## 📞 Support

For questions or issues regarding this API documentation, please contact the development team.

**Last Updated:** January 15, 2024
