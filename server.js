// import express from "express"
const express = require("express");
const notesroutes = require("./routes/notesroutes.js");
const { conn } = require("./src/config/db.js");
const app = express();
conn();
app.use(express.json());
app.use("/api/notes",notesroutes);
app.use(rateLimiter);
app.use(
    cors({
        origin:"http://localhost:5173",
    })
);
app.listen(5003,()=>{
console.log("done");
});
