import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import errorHandler from './middleware/errorHandler.js';

// Route imports
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import productRoutes from './routes/productRoutes.js';
import venueRoutes from './routes/venueRoutes.js';
import jewelleryRoutes from './routes/jewelleryRoutes.js';
import makeupRoutes from './routes/makeupRoutes.js';
import cateringRoutes from './routes/cateringRoutes.js';
import decoratorRoutes from './routes/decoratorRoutes.js';
import entertainmentRoutes from './routes/entertainmentRoutes.js';
import photographyRoutes from './routes/photographyRoutes.js';
import accommodationRoutes from './routes/accommodationRoutes.js';
import vehicleRoutes from './routes/vehicleRoutes.js';
import giftRoutes from './routes/giftRoutes.js';
import rentalRoutes from './routes/rentalRoutes.js';
import premarriageRoutes from './routes/premarriageRoutes.js';
import { getGoldRates } from './controllers/goldRateController.js';

dotenv.config();

const app = express();

// ──── Global Middleware ────
app.use(cors());
app.use(express.json());

// ──── Health Check ────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', smtp: process.env.SMTP_USERNAME ? 'configured' : 'missing' });
});

// ──── API Routes ────
app.use('/api', authRoutes);                    // /api/send-otp, /api/verify-otp, /api/resend-otp
app.use('/api/users', userRoutes);              // /api/users/register, /api/users/login, /api/users/admin
app.use('/api/orders', orderRoutes);            // /api/orders, /api/orders/admin, /api/orders/:email
app.use('/api/products', productRoutes);        // /api/products, /api/products/categories, /api/products/:id
app.use('/api/venues', venueRoutes);            // /api/venues, /api/venues/locations, /api/venues/:id
app.use('/api/jewellery', jewelleryRoutes);     // /api/jewellery, /api/jewellery/categories, /api/jewellery/:id
app.use('/api/makeup-artists', makeupRoutes);   // /api/makeup-artists, /api/makeup-artists/filters, /api/makeup-artists/:id
app.use('/api/caterers', cateringRoutes);       // /api/caterers, /api/caterers/categories, /api/caterers/:id
app.use('/api/decorators', decoratorRoutes);    // /api/decorators, /api/decorators/categories, /api/decorators/:id
app.use('/api/entertainment', entertainmentRoutes); // /api/entertainment, etc.
app.use('/api/photography', photographyRoutes);     // /api/photography, etc.
app.use('/api/accommodation', accommodationRoutes); // /api/accommodation, etc.
app.use('/api/vehicles', vehicleRoutes);        // /api/vehicles, etc.
app.use('/api/gifts', giftRoutes);              // /api/gifts, etc.
app.use('/api/rentals', rentalRoutes);          // /api/rentals, etc.
app.use('/api/premarriage', premarriageRoutes); // /api/premarriage, etc.
app.get('/api/gold-rates', getGoldRates);       // /api/gold-rates

// ──── Global Error Handler ────
app.use(errorHandler);

export default app;
