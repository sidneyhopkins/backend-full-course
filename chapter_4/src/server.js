import express from 'express';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './routes/authRoutes.js'
import todoRoutes from './routes/todoRoutes.js'
import authMiddleware from "./middleware/authMiddleware.js"

const app = express()
const PORT = process.env.PORT || 5003;

// get file path from URL of current module
const __filename = fileURLToPath(import.meta.url);
// get directory name from the file path
const __dirname = dirname(__filename);


// --- Middleware ---
app.use(express.json())
// serves html file from /public directory
// tells express to serve all files form the public folder as static assets.
// Any requests for the css files will be resolved to the public dir
app.use(express.static(path.join(__dirname, '../public')))

// serve HTML from /public
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
});

// routes
app.use('/auth', authRoutes)
app.use('/todos', authMiddleware, todoRoutes)

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`)
});