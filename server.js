const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
dotenv.config()
const app = express();
app.use(express.json())
app.use(cors())

//port
const PORT = process.env.PORT


app.get("/",(req,res) => {
   
  
    
    res.send("Welcome Adminiiiii")
   
})

app.listen(PORT || 4000,() => {
    console.log(`Server Running :http://localhost:${PORT}`);
    
})
