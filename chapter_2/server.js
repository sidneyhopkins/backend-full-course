const express = require('express');
const app = express();
const PORT = 8383

const data = ["James"];

// middleware
app.use(express.json())

// website endpoints
app.get('/', (req, res) => {
  res.send(`
    <body>
      <p>${JSON.stringify(data)}</p>
      <h1>homepage</h1>
      <a href="/dashboard">Dashboard -> </a>
    </body>
      `)
})

app.get('/dashboard', (req, res) => {
  res.send(`    
      <body>
      <p>${JSON.stringify(data)}</p>
      <h1>dashboard</h1>
      <a href="/"> <- Home </a>
    </body>
      `)
})

// api endpoints
app.get('/api/data', (req, res) => {
  res.send(data)
})

app.post('/api/data', (req, res) => {
  const newEntry = req.body
  data.push(newEntry.name)
  res.sendStatus(201)
})

app.delete('/api/data', (req, res) => {
  data.pop()
  console.log('deleted the last item')
  res.sendStatus(201)
})

app.listen(PORT, () => {
  console.log(`Server has started on ${PORT}`)
})
