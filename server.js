const app = require("./app");
const connectDB = require("./config/db");

const PORT = 3000;
async function startServer(){
    await connectDB();

    app.listen(PORT,()=>{
        console.log("Server Started!");

});
}
console.log("MONGO_URI exists:", !!process.env.MONGO_URI);
startServer();

