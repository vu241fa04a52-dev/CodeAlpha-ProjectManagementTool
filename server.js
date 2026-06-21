const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const http = require("http");

const {Server} = require("socket.io");


const app = express();


const server = http.createServer(app);



const io = new Server(server,{

cors:{
origin:"*"
}

});



app.use(cors());

app.use(express.json());





mongoose.connect(process.env.MONGO_URL)

.then(()=>{

console.log("MongoDB Connected");

})

.catch(err=>{

console.log(err);

});





// SOCKET CONNECTION


io.on("connection",(socket)=>{


console.log("User connected");



socket.on("newTask",(data)=>{


socket.broadcast.emit(
"taskAdded",
data
);


});



socket.on("newComment",(data)=>{


socket.broadcast.emit(
"commentAdded",
data
);


});



});






// ROUTES


const authRoutes = require("./routes/auth");

const projectRoutes = require("./routes/projects");

const taskRoutes = require("./routes/tasks");

const commentRoutes = require("./routes/comments");



app.use("/auth",authRoutes);

app.use("/projects",projectRoutes);

app.use("/tasks",taskRoutes);

app.use("/comments",commentRoutes);






app.get("/",(req,res)=>{


res.send(
"Project Management Tool Backend"
);


});





server.listen(5000,()=>{


console.log(
"Server running on port 5000"
);


});