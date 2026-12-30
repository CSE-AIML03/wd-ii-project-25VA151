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

    if (i === -1) return res.send("Employees not founds");

    employees.splice(i, 1);
    res.send("Employee deleted");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});