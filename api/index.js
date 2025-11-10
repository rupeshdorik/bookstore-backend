import express from 'express';

import connectDB from '../config/db.js'
import authRoutes from '../routes/auth.routes.js'
import bookRoutes from '../routes/book.route.js'
import orderRoutes from '../routes/order.route.js'
import aiRoutes from '../routes/ai.routes.js'
const app = express();


app.use(express.json());
connectDB()
  
const PORT = 3000;


app.get('/', (req, res) => {
  res.send('Book Store API is Running')
})

app.use("/api/auth", authRoutes)
app.use("/api/books", bookRoutes)
app.use("/api/order", orderRoutes)
app.use("/api/ai", aiRoutes)

app.listen(PORT, () =>{
    console.log(`Server is runnig at ${PORT}`);
})