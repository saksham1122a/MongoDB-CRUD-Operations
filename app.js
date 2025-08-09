const express = require('express');
const app = express();

const userModel = require('./usermodel'); 


// Now on basis of this model we can perfrom CRUD oeprations.

app.get('/', (req, res) =>{

    res.send("Hey");
})

// whenever I make changes or edit name, the name will get stored in the database and I can search it later also
app.get('/create', async (req, res) =>{
        let createdUser = await userModel.create({            // in our schema we clearly mentioned user have to fill name, username, and email.
        name: "Tyson",
        email: "tyson@gmail.com",
        username: "Tyson"
    })           // This code is asynchronous so this will not run first
    // console.log("Hey");       // This will run first, to avoid this problem we can use async/await.
    res.send(createdUser);
});    

app.get('/update', async (req, res) =>{
    let updatedUser = await userModel.findOneAndUpdate({username: "Saksham"}, {name:"saksham nanda"}, {new:true})  
   res.send(updatedUser);
}); 

app.get('/read', async (req, res) => {
   let users = await userModel.find();    // using find() method we can read all records.
   res.send(users);
})

// app.get('/read', async (req, res) => {
//    let users = await userModel.findOne({username: "Saksham"});    // For searching only specific records.
//    res.send(users);
// })

app.get('/delete', async (req, res) => {
   let users = await userModel.findOne({username: "Saksham"}); 
   res.send(users);
})

app.listen(3000);