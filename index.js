const express = require('express');
const app = express();
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const TodoTask = require("./models/TodoTask");

dotenv.config();

app.use(express.urlencoded({extended: true}));
app.use("/static", express.static("public"));


mongoose.connect(process.env.DB_CONNECT) 
.then(() => { 
console.log("Connected to db!"); 
app.listen(3000, () => console.log("Server Up and running")); 
}) 
.catch((err) => { console.error(err); }); 

app.set("view engine","ejs");

// app.get('/', (req, res) => {
//     res.render('todo.ejs');
// });
app.get('/', async (req, res) => {
    try{
        const taskresults = await TodoTask.find({},);
        res.render("todo.ejs", {todoTasks: taskresults });
    }catch (err) {
        res.status(500).send(err);
        res.redirect("/");
    }
});

// app.post('/', (req, res) => {
//     console.log(req.body);
// });

app.post('/', async (req, res) => {
    const todoTask = new TodoTask({
        content: req.body.content
    });

    try{
        await todoTask.save();
        res.redirect("/");
    }catch (err) {
        res.status(500).send(err);
        res.redirect("/");
    }
});

app.route("/remove/:id").get(async (req, res)=>{
    try{
        const id = req.params.id;
        await TodoTask.findByIdAndDelete(id);
        res.redirect("/");
    }catch (err){
        res.status(500).send(err);
    }
})

app
    .route("/edit/:id")
    .get(async (req, res)=>{
        const id = req.params.id;
        try {
            const taskedits = await TodoTask.find({},);
            res.render("todoEdit.ejs", {todoTasks: taskedits, idTask: id});
        }catch (err){
            res.status(500).send(err);
            res.redirect("/");
        }
    })
    .post(async (req, res)=>{
        const id = req.params.id;
        try{
            await TodoTask.findByIdAndUpdate(id, {content: req.body.content});
            res.redirect("/");
        }catch (err) {
            res.status(500).send(err);
            res.redirect("/");
        }
    });