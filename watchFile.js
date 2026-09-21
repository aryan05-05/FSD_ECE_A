import fs from 'fs';


fs.watchFile("notes.txt", (eprev, curr)=> {
    console.log("Event: ", eventType);
    console.log("Filename: ", filename);
});