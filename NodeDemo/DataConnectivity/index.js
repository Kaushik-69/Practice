let express = require('express')
let app = express()
let mongoose = require('mongoose')


// MongoDB Connection URL (Without dotenv)
const uri = "mongodb+srv://kaushi:8wSxmT7ECMcT74We@main.8caar.mongodb.net/?retryWrites=true&w=majority&appName=main";

// Connect to MongoDB
mongoose
    .connect(uri, {dbName: 'Product'}).then(() =>{
        console.log("MongoDB Connected Successfully")
    })
    .catch((err) =>
    {console.error("MongoDB Connection Error:", err)
    })

const document = new mongoose.Schema(
    {
        Name:String,
        Ram:String,
        Cost:Number
    }
)
const collection = mongoose.model('Mobiles',document)

app.get('/',(req,res)=>{
    res.sendFile(__dirname+'/index.html')
})
app.use(express.urlencoded({ extended:true}))


//insert data
app.post('/submit',async (req,res)=>{
    try{
        let { Name, Ram, Cost } = req.body;
        let newDoc = new collection({Name, Ram, Cost})
        await newDoc.save()
        res.send("Data Submitted Successfully")
    }
    catch (error) {
        res.status(500).json({ error: "Internal Server Error", details: error.message });
    }
})


//delete data
app.delete('/delete',async (req,res)=>{
    try{
        await collection.deleteOne({ Name: "ouk" })
        res.send("Data Deleted Successfully")
    }
    catch (error) {
        res.status(500).json({ error: "Internal Server Error", details: error.message });
    }
})
//update
app.put('/update',async (req,res)=>{
    try {
        // Update the document where Name is "ouk"
        await collection.updateOne(
            { Name: "ouk" }, // Filter
            { $set: { Ram: "10gb" } } // Update operation
        );

        // Send a success response
        res.send("Data Updated Successfully");
    } catch (error) {
        // Handle any errors
        console.error("Error updating document:", error);
        res.status(500).send("An error occurred while updating the data");
    }
})


//view data
app.get('/all',async (req,res)=>{
    try{
        let result = await collection.find()
        res.json(result)
    }
    catch (error) {
        res.status(500).json({ error: "Internal Server Error", details: error.message });
    }
})
app.listen(5000,()=>{
    console.log(`Server is running on port 5000`)
})

