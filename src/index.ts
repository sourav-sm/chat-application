import { WebSocketServer,WebSocket } from "ws";

const wss=new WebSocketServer({port:8080})

let connectedUser=0;
let allSocket:WebSocket[]=[];

wss.on("connection",(socket)=>{
    connectedUser++;
    console.log("Connected User #"+connectedUser);
    allSocket.push(socket);
    //GLOBAL VARIABLE FOR CREATING A ALL SOCKET ROOM
    

    //NOW LETS IMPLEMENT THE MESSAGE PART
    socket.on("message",(message)=>{
        // console.log("Message recieved "+message.toString());
        // socket.send(message.toString()+":message recieved from the server")

        //STEP 2 : TILL NOW I CAN ONLY SEE MY MESSAGE THAT I SEND, NOW WAHT IF I HAVE TO CREATE A GROUP WHERE WE HAVE 
        //MULTIPLE USER AND WE WANT TO MAKE A ROOM AND WE CAN CHAT OVER THERE
        //SOLUTION -- WE CAN CREATE A GOLBAL ALLSOCKET WHERE WE WILL STORE ALL SOCKET
        for(let i=0;i<allSocket.length;i++){
            const s=allSocket[i];//store ith socket info
            if(!s)continue;
            s.send(message.toString()+": from the server# "+connectedUser);
        }

    })
})
