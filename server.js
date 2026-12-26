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
    const {username,password} = req.body || {}
    if(!username || !password){
        return res.json({message:"i cannot get username and password"})

    }
    if(username !="mohan" || String(password) != 7989){
        return res.json({
            message:"Invalid Credential"
        })
    }
    res.send("Welcome Adminiiiii")
   
})

app.listen(PORT || 4000,() => {
    console.log(`Server Running :http://localhost:${PORT}`);
    
})
