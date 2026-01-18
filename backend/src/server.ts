import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import prisma from "./lib/database";
import authRoutes from "./routes/auth.routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

app.get('/api/health', async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.json({
            status: 'ok',
            message: 'Health Complete',
            database: 'connected',
            timestamp: new Date().toISOString()

        })
    } catch (err) {
        res.status(500).send({
            status: 'error',
            message: 'API running but database error',
            database: 'disconnected',
            timestamp: new Date().toISOString()
        })
    }
});

app.use('/api/auth', authRoutes)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
