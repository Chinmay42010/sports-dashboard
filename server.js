import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

/*
Connection states

0: OPENING
1: OPEN(the only state where we can safely .send())
2: CLOSING
3: CLOSED
*/

// connection event
wss.on('connection', (socket, request) => {
    const ip = request.socket.remoteAddress;

    socket.on('messsage', (rawData) => {
        const message = rawData.toString()
        console.log({ rawData});
        
        wss.clients.forEach((client) => {
            if(client.readyState === WebSocket.OPEN) client.send(`Server Broadcast: ${message}`);

        });
    })

    socket.on('error', (err) => {
        console.log(`Error: ${err.message}: ${ip}`);
    })

    socket.on('close', () => {
        console.log(`Client Disconnected`);
    })
})


console.log(`Websocket Server is live on ws://localhost:8080`);
