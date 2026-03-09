const express = require("express");
const app = express();

app.use(express.json());

let apps = [
  {name:"Calculator", developer:"Demo Dev"},
  {name:"Notes App", developer:"Demo Dev"}
];

app.get("/apps", (req,res)=>{
  res.json(apps);
});

app.listen(3000, ()=>{
  console.log("Server running on port 3000");
});