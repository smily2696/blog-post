import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import connectDB from './configs/db.js';
import adminRouter from './routes/adminRoutes.js'
import blogRouter from './routes/blogRoutes.js'

const app = express();

await connectDB()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
    res.send("working blog")
})
app.use('/api/blog', blogRouter

)
app.use('/api/admin', adminRouter)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('server running' + PORT))

export default app;