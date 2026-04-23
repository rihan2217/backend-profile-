const express = require('express');
const ejs = require('ejs');

const app = express();
const path = require('path');
const UserModel = require('./usermodel');

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(express.static(path.join(__dirname,'public')));
app.set('view engine','ejs');


app.post('/create',async (req,res)=>{
    const {username,email,image} = req.body;
    let user = await UserModel.create({
            username,
            email,
            image
    })
    res.redirect('/read');
})

app.post('/update/:id',async (req,res)=>{
     const { username, email, image } = req.body;
    const id = req.params.id;

    const user = await UserModel.findByIdAndUpdate(
        id,
        { username, email, image },
        { new: true } // returns the updated document
    );
    res.redirect('/read');
})

app.get('/edit/:id',async (req,res)=>{
    let user = await UserModel.findById(req.params.id);
    res.render('edit', { user });
})

app.get('/delete/:id', async (req,res)=>{
    let user = await UserModel.findOneAndDelete(
        req.params.id
    );
    res.redirect('/read')
})

app.get('/read',async (req,res)=>{
    let read = await UserModel.find();
    res.render('read', { read });
})

app.get('/',(req,res)=>{
    res.render('index');
})



app.listen(3000);