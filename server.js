const app=require('./src/app');
const {createServer}=require('http');
const { send } = require('process');
const {Server}=require('socket.io');
const Httpserver=createServer(app);
const io=new Server(Httpserver,{
    cors:{
        origin:"http://localhost:5173",
        methods:["GET,POST"],
        allowedHeaders:["Content-Type"],
        credentials:true
    }
});
const GenerateContent=require('./src/services/ai');
const ChatHistory=[
    {
        role:"user",
        parts:[{text:"My name is Ritul"}] 
    },
    {
        role:"model",
        parts:[{text:"okay Ritul"}] 
    }
];
io.on('connection',(socket)=>{
    console.log("op");
    socket.on('disconnect', ()=>{
        console.log("Disconnected");
    })
    socket.on('message',async(msg)=>{
      //  const obj = msg.JSON();
        console.log(msg);
        ChatHistory.push({
            role:"user",
            parts:[{text:msg}]
        })
        const ans= await GenerateContent(ChatHistory);
        ChatHistory.push({
            role:"model",
            parts:[{text:ans}]
        })
        socket.emit("welcome", ans);
    })
    
});
Httpserver.listen(2000,()=>{
    console.log("app is responding");
});