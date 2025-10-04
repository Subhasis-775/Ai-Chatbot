import app from './app.js';
import {createServer} from 'http';

import { Server } from 'socket.io';
import generateResponse from './sercvices/aiService.js';
const httpServer=createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*", 
  },
});
const chatHistory=[];
io.on("connection",(socket)=>{
    console.log("A user connected");

    socket.on("disconnect",()=>{
        console.log("user disconnected");
    });

    socket.on('ai-message',async(data)=>{
        chatHistory.push({
            role:"user",
            parts:[{text:data.message}]
        })
        const res=await generateResponse(chatHistory);
        chatHistory.push({
            role:"model",
            parts:[{text:res}]
        });
        console.log(res);
        socket.emit("ai-response",{res})
    })
})

httpServer.listen(3000,()=>{
    console.log(`server is running on port 3000`)
})