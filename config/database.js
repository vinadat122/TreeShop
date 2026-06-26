const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/TreeShop")

.then(() => {

    console.log("Mongo Connected");

})

.catch((err) => {

    console.log(err);

});