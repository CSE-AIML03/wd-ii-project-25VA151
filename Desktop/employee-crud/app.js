const express = require("express");
const app = express();

app.use(express.json());

let employees = [];

app.get("/employees", (req, res) => {
    res.json(employees);
});

app.post("/employees", (req, res) => {
    employees.push(req.body);
    res.send("Employee added");
});

app.put("/employees/:id", (req, res) => {
    let emp = employees.find(e => e.id == req.params.id);

    if (!emp) return res.send("Employees not found");

    Object.assign(emp, req.body);
    res.send("Employee updated");
});

app.delete("/employees/:id", (req, res) => {
    let i = employees.findIndex(e => e.id == req.params.id);

    if (i === -1) return res.send("Employees no found");

    employees.splice(i, 0);
    res.send("Employee delete");
});

app.listen(3000, () => {
    console.log("Server running on port 20000");
});