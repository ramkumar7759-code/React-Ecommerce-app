# Backend Implementation Quick Reference Guide
## RAM's Store E-Commerce Application

---

## 📊 API Endpoints Summary

### Authentication (6 endpoints)
| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| POST | `/auth/register` | User registration | ❌ No |
| POST | `/auth/login` | User login | ❌ No |
| POST | `/auth/admin-login` | Admin login | ❌ No |
| POST | `/auth/logout` | User logout | ✅ Yes |
| GET | `/auth/me` | Get current user | ✅ Yes |
| POST | `/auth/verify-token` | Verify JWT token | ✅ Yes |

### Products (5 endpoints)
| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| GET | `/products` | Get all products (paginated) | ❌ No |
| GET | `/products/:id` | Get product by ID | ❌ No |
| GET | `/products/search` | Search products | ❌ No |
| GET | `/products/featured` | Get featured products | ❌ No |
| GET | `/products/category/:category` | Get products by category | ❌ No |

### Shopping Cart (5 endpoints)
| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| POST | `/cart/add` | Add item to cart | ✅ Yes |
| GET | `/cart` | Get user's cart | ✅ Yes |
| PUT | `/cart/:productId` | Update cart item quantity | ✅ Yes |
| DELETE | `/cart/:productId` | Remove item from cart | ✅ Yes |
| DELETE | `/cart` | Clear entire cart | ✅ Yes |

### Orders & Checkout (6 endpoints)
| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| POST | `/orders/create` | Create new order | ✅ Yes |
| POST | `/orders/:orderId/payment` | Process payment | ✅ Yes |
| GET | `/orders/:orderId` | Get order details | ✅ Yes |
| GET | `/orders` | Get user's order history | ✅ Yes |
| PUT | `/orders/:orderId/status` | Update order status | ✅ Yes (Admin) |
| PUT | `/orders/:orderId/cancel` | Cancel order | ✅ Yes |

### Contact & Support (3 endpoints)
| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| POST | `/contact/submit` | Submit contact form | ❌ No |
| GET | `/contact/messages` | Get contact messages | ✅ Yes (Admin) |
| POST | `/contact/messages/:id/reply` | Reply to contact message | ✅ Yes (Admin) |

### Admin Management (10 endpoints)
| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| GET | `/admin/dashboard` | Dashboard statistics | ✅ Yes (Admin) |
| POST | `/admin/products` | Add new product | ✅ Yes (Admin) |
| PUT | `/admin/products/:productId` | Update product | ✅ Yes (Admin) |
| DELETE | `/admin/products/:productId` | Delete product | ✅ Yes (Admin) |
| GET | `/admin/users` | Get all users | ✅ Yes (Admin) |
| DELETE | `/admin/users/:userId` | Delete user | ✅ Yes (Admin) |
| GET | `/admin/orders` | Get all orders | ✅ Yes (Admin) |
| GET | `/admin/inventory` | Get inventory status | ✅ Yes (Admin) |
| PUT | `/admin/inventory/:productId` | Update inventory | ✅ Yes (Admin) |
| GET | `/admin/reports/sales` | Get sales report | ✅ Yes (Admin) |

---

## 🏗️ Architecture Overview

```
Frontend (React) → API Gateway → Node.js Backend → Database (MySQL/MongoDB)
                                    ↓
                              JWT Authentication
                                    ↓
                              Authorization Middleware
                                    ↓
                              Route Controllers
                                    ↓
                              Business Logic
                                    ↓
                              Database Models
```

---

## 🔐 Authentication Flow

### User Registration & Login
```
1. User submits email/password
2. Backend validates input
3. Check if user exists
4. Hash password (bcrypt)
5. Store in database
6. Generate JWT token
7. Return token to frontend
8. Frontend stores token (localStorage/sessionStorage)
9. Frontend includes token in Authorization header for protected routes
```

### Admin Authentication
```
1. Admin submits admin email/password
2. Validate credentials
3. Check admin role in database
4. Generate JWT token with admin scope
5. Return token to frontend
```

---

## 💾 Database Models

### User Model
```javascript
{
  id: ObjectId/UUID,
  name: String (required),
  email: String (required, unique),
  password: String (hashed, required),
  phone: String,
  role: String (enum: ['user', 'admin']),
  createdAt: Date,
  updatedAt: Date,
  lastLogin: Date
}
```

### Product Model
```javascript
{
  id: ObjectId/UUID,
  name: String (required),
  price: Number (required),
  desc: String (required),
  category: String (required),
  img: String (URL),
  stock: Number (default: 0),
  rating: Number (0-5),
  reviews: Number,
  specifications: Object,
  createdAt: Date,
  updatedAt: Date,
  isActive: Boolean (default: true)
}
```

### Cart Model
```javascript
{
  id: ObjectId/UUID,
  userId: ObjectId/UUID (required),
  items: [
    {
      productId: ObjectId/UUID,
      name: String,
      price: Number,
      quantity: Number,
      img: String
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

### Order Model
```javascript
{
  id: ObjectId/UUID,
  userId: ObjectId/UUID (required),
  orderNumber: String (unique),
  items: [
    {
      productId: ObjectId/UUID,
      name: String,
      quantity: Number,
      price: Number
    }
  ],
  totalAmount: Number,
  status: String (enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']),
  paymentStatus: String (enum: ['pending', 'completed', 'failed', 'refunded']),
  paymentMethod: String (enum: ['card', 'upi', 'netbanking', 'cod']),
  shippingAddress: Object,
  trackingNumber: String,
  estimatedDelivery: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Contact Model
```javascript
{
  id: ObjectId/UUID,
  name: String (required),
  email: String (required),
  message: String (required),
  status: String (enum: ['new', 'replied', 'resolved']),
  reply: String,
  createdAt: Date,
  repliedAt: Date
}
```

---

## 🚀 Technology Stack Recommendations

### Backend Framework
- **Express.js** (Node.js web framework)
- **Node.js** (v14+ recommended)

### Database
- **MongoDB** with Mongoose (recommended for NoSQL flexibility)
- OR **MySQL/PostgreSQL** with Sequelize/TypeORM

### Authentication
- **JWT** (JSON Web Tokens)
- **bcryptjs** (Password hashing)

### Validation
- **Joi** or **Express Validator**

### Payment Gateway Integration
- **Stripe** (Card payments)
- **Razorpay** (UPI & Net Banking)
- **Square** (Alternative)

### Additional Packages
- **cors** (Cross-Origin Resource Sharing)
- **dotenv** (Environment variables)
- **multer** (File uploads)
- **axios** (HTTP client)
- **helmet** (Security headers)
- **morgan** (HTTP logging)
- **redis** (Caching)

---

## 📋 Implementation Checklist

### Phase 1: Setup & Authentication
- [ ] Setup Node.js project with Express
- [ ] Configure database connection
- [ ] Create User schema/model
- [ ] Implement user registration endpoint
- [ ] Implement user login endpoint
- [ ] Implement admin login endpoint
- [ ] Setup JWT authentication middleware
- [ ] Create authentication guard for protected routes

### Phase 2: Product Management
- [ ] Create Product schema/model
- [ ] Implement get all products endpoint
- [ ] Implement get product by ID endpoint
- [ ] Implement search products endpoint
- [ ] Implement get featured products endpoint
- [ ] Implement category filter
- [ ] Setup pagination for product list

### Phase 3: Shopping Cart
- [ ] Create Cart schema/model
- [ ] Implement add to cart endpoint
- [ ] Implement get cart endpoint
- [ ] Implement update cart item endpoint
- [ ] Implement remove from cart endpoint
- [ ] Implement clear cart endpoint
- [ ] Add cart validation (product exists, stock availability)

### Phase 4: Orders & Checkout
- [ ] Create Order schema/model
- [ ] Implement create order endpoint
- [ ] Implement payment processing endpoint
- [ ] Integrate payment gateway
- [ ] Implement order details endpoint
- [ ] Implement order history endpoint
- [ ] Implement order status update endpoint
- [ ] Implement order cancellation endpoint

### Phase 5: Admin Features
- [ ] Create admin dashboard statistics endpoint
- [ ] Implement product management (CRUD)
- [ ] Implement user management endpoints
- [ ] Implement inventory management
- [ ] Implement sales reports
- [ ] Implement order management for admins

### Phase 6: Additional Features
- [ ] Implement contact form submission
- [ ] Implement contact message management for admins
- [ ] Setup email notifications
- [ ] Implement error handling & logging
- [ ] Setup security (CORS, rate limiting, validation)
- [ ] Write unit tests
- [ ] Write integration tests

### Phase 7: Deployment
- [ ] Setup environment variables
- [ ] Configure production database
- [ ] Setup payment gateway for production
- [ ] Deploy to hosting (Heroku, AWS, Azure, etc.)
- [ ] Setup monitoring & logging
- [ ] Configure SSL certificate

---

## 🔒 Security Considerations

1. **Password Security**
   - Use bcryptjs with salt rounds (10+)
   - Never store plain text passwords
   - Enforce strong password policy

2. **JWT Security**
   - Use strong secret key (minimum 32 characters)
   - Set short expiration time (24 hours max)
   - Implement refresh token mechanism
   - Verify token signature on every request

3. **Input Validation**
   - Validate all user inputs on backend
   - Use allowlists for allowed values
   - Sanitize inputs to prevent injection attacks
   - Validate file uploads

4. **CORS**
   - Configure CORS for frontend domain only
   - Restrict allowed methods (GET, POST, PUT, DELETE)
   - Restrict allowed headers

5. **Rate Limiting**
   - Implement rate limiting on login endpoint
   - Implement rate limiting on contact form
   - Implement rate limiting on payment endpoints

6. **Database Security**
   - Use parameterized queries
   - Implement database user with limited privileges
   - Encrypt sensitive data in database
   - Regular database backups

7. **HTTPS**
   - Always use HTTPS in production
   - Use secure cookie flags
   - Implement HSTS headers

8. **Error Handling**
   - Don't expose internal error details to users
   - Log all errors securely
   - Implement proper error messages

---

## 📝 Request/Response Headers

### Required Request Headers
```
Content-Type: application/json
Authorization: Bearer <JWT_TOKEN> (for protected routes)
```

### Response Headers
```
Content-Type: application/json
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000
```

---

## 🧪 Testing Strategy

### Unit Tests
- Test individual functions and middleware
- Mock database calls
- Test validation logic
- Test authentication

### Integration Tests
- Test API endpoints
- Test database operations
- Test authentication flow
- Test payment processing

### Test Tools
- **Jest** (Testing framework)
- **Supertest** (HTTP assertions)
- **Sinon** (Spies, stubs, mocks)

---

## 📊 Performance Optimization

1. **Database Indexing**
   - Index frequently searched fields (email, productId)
   - Index foreign keys
   - Index timestamp fields

2. **Caching**
   - Cache product list
   - Cache featured products
   - Cache user sessions
   - Use Redis for cache

3. **Query Optimization**
   - Use select() to limit fields
   - Implement pagination
   - Use database aggregation pipelines
   - Avoid N+1 queries

4. **API Optimization**
   - Compress responses (gzip)
   - Implement CDN for static files
   - Use connection pooling
   - Implement request queuing

---

## 🚨 Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| CORS errors | Frontend domain not allowed | Configure CORS middleware |
| 401 Unauthorized | Missing/invalid token | Check Authorization header |
| Duplicate key error | Unique constraint violation | Check for duplicate emails |
| Payment failures | Invalid test cards | Use correct test card numbers |
| Slow queries | Missing indexes | Add database indexes |
| Memory leaks | Unclosed connections | Use connection pooling |

---

## 📞 API Rate Limits

- **Public endpoints**: 100 requests/minute
- **Login endpoint**: 5 requests/minute
- **Payment endpoint**: 10 requests/minute
- **Admin endpoints**: 200 requests/minute

---

## 🔄 Deployment Checklist

- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] SSL certificate installed
- [ ] CORS configured for production domain
- [ ] Rate limiting enabled
- [ ] Error logging setup
- [ ] Payment gateway configured for production
- [ ] Database backups scheduled
- [ ] Monitoring & alerts setup
- [ ] Load balancing configured

---

**Document Version**: 1.0  
**Last Updated**: January 15, 2024  
**Status**: Ready for Implementation

