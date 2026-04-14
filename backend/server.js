const app = require("./src/app");
const connectDB = require("./src/db/db");
require("dotenv").config();             // ye line ke bina  hm .env ke password nhi access  kar sakten hai

connectDB();

app.listen(3000, ()=>{
    console.log("server is runnige on port 3000");
})