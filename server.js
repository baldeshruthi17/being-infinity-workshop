const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("frontend"));

const users = [
    {
        "id":1,
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "id": 2,
        "name":"Jane Doe",
        "gender":"FeMale",
        "image":"jane.png"
    }  
]
var nextId = 3;
function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id === id){
            return i;
        }
    }
    return -1;
}

app.get("/api/users",function(req,res){
    res.status(200).json(users);
});

app.get("/api/users/random-user",function(req,res){
    if(users.length === 0){
        return res.status(404).json({"message":"No Users available"});
    }
     const randomIndex = Math.floor(Math.random() * users.length);
     return res.status(200).json(users[randomIndex]);
});

app.get("/api/users/:id",function(req,res){
    const id = parseInt(req.params.id);
    const index = findIndex(id);
    if(index === -1){
        res.status(404).json({"message":"User not found with id: "+id});
    }
    else{
        res.status(200).json(users[index]);
    }
});

app.post("/api/users",function(req,res){
    if(!req.body.name || !req.body.gender){
        res.status(400).json({"message": "Name and gender are mandatory to create"
        });
    }
var newUser = {
    "id":nextId++,
    "name": req.body.name,
    "gender": req.body.gender,
    "image": req.body.image
}
users.push(newUser);
return res.status(201).json({"message":"New User is created",
    "CreatedUser": newUser
})
});

app.patch("/api/users/:id",function(req,res){
    const id = Number(req.params.id);
    const index = findIndex(id);
    if(index === -1){
        return res.status(404).json({"message":"User not found with id: "+id});
    }
    if(req.body.name){
        users[index].name = req.body.name;
    }
    if(req.body.gender){
        users[index].gender=req.body.gender;
    }
    if(req.body.image){
        users[index].image = req.body.image;
    }
    return res.status(200).json({"message":"User Updated Successfully",
        "UpdatedUser": users[index]
    });
});

app.delete("/api/users/:id",function(req,res){
    const id = Number(req.params.id);
    const index = findIndex(id);
    if(index === -1){
        return res.status(404).json({"message":"User not found with id: " + id});
    }
    users.splice(index,1);
    return res.status(200).json({"message":"User Deleted Successfully",
        "DeletedUserId": id
    });

});



app.listen(port,function(){
    console.log("Server is running on :http://localhost:" + port);
});