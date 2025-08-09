const mongoose = require('mongoose')

mongoose.connect(`mongodb://127.0.0.1:27017/mongopractice`)  // Here //127.0.0.1 is similar to localhost and we can also write localhost there, 27017 is the server port of the mongodb, here mongopractice is the name of the mongodb server, it can be anything.

const userSchema = mongoose.Schema({    // Schema is like the things that user can have
    name: String,
    username: String,
    email: String
})                 // mongoose.Schema is a method which accepts an object

                        // Now Let's just create Model
// Q. Why Model?
// Ans. Because without models we cannot perform operations like create, read, update and so on. Model let us perform these tasks.

module.exports = mongoose.model("User", userSchema);
           // it will always create a plural named model for the model name we have written like User -> Users, and later we also have to define which schema we wanna use like in this case we wanna use userSchema.
