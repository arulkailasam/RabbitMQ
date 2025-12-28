import CreateChannel from "./send.js";
import { SendToQueue } from "./send.js" 
import ListenToQues from "./receive.js"

var isSleeping = false;

ListenToQues();
console.log("Listening.....")

CreateChannel();
console.log("Created Sender.....");

function loop() {
    if (!isSleeping) {
        SendToQueue("Hello Guys.....["+ Math.random() * 1000 +"]");
    }
    setTimeout(loop, 8000);
}

setTimeout(loop, 8000);
