let express = require('express')
let app = express();
let data = require('./product')


app.get('/', (req, res)=>{
    res.json(data)
})

app.get('/details/:Name',(req,res)=>{
    let Name = req.params.Name
    let result = data.find((doc)=>doc.Name === Name)
    res.json(result)
})
app.get('/details/id/:id',(req,res)=>{
    let id = Number(req.params.id)
    let result = data.find((doc)=>doc.id === id)
    res.json(result)
})
app.listen(5000,()=>{
    console.log('Server running on port 5000')
})

