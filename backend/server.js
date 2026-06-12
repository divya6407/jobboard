import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectdb from './config/db.js';
import authRouters from './routes/authRoutes.js';
import jobRouters from './routes/jobRoutes.js'
import appRouters from './routes/appRoutes.js'
// Load .env variables into process.env
dotenv.config();
connectdb();
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true, }))

app.use(express.json());
app.use('/uploads', express.static('uploads')); // serve resume files
app.use('/api/auth',authRouters);
app.use('/api/jobs',jobRouters);
app.use('/api/applications',appRouters);

// Basic route to confirm the server is alive
app.get('/', (req, res) => {
  res.json({ message: 'Server is alive!' });
});

app.use((err,req,res,next)=>{
  console.log('❌Error: ',err.message);
  res.status(err.statusCode||500).json({success:false,message:err.message||'Internal Server Error'});
});
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT} `);
});
