import express from "express";
import { connectDb } from "./src/config/database.js";
import dotenv from "dotenv";
import { Usermodel } from "./src/Model/user.js";

dotenv.config();
const app = express();

app.use(express.json())

app.post("/signup", async (req, res) => {
    console.log(req.body);
    const user = new Usermodel(req.body);
    try {
        await user.save();
        res.status(201).send("User Register Successfully");
    } catch (e) {
        console.log(e.message);
        res.status(500).send(e.message);
    }

});

app.get("/user", async (req, res) => {
    const email = req.body.emailId;
    try {
        
        const user = await Usermodel.find({ emailId: email });
        if(user.length === 0){
            return res.status(404).send("User Not Found");
        }
        res.status(200).send(user);
    } catch (e) {
        console.log(e.message);
        res.status(500).send(e.message);
    }

})
app.get("/feed", async (req, res) => {
   try{
      const user = await Usermodel.find();
      res.status(200).send(user);
      
   }catch(e){
    console.log(e.message);
    res.status(500).send(e.message);
   }
})

await connectDb();

app.listen(process.env.PORT, () => {
    console.log("Server Started");
});
