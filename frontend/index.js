const users = [
    {
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "name":"Jane Doe",
        "gender":"FeMale",
        "image":"jane.png"
    }  
]
var curId = 0;
function toggleUser(){
    curId = (curId + 1) % users.length;
    const userImg = document.getElementById("user-img");
    const userName = document.getElementById("username");
    const userGender = document.getElementById("usergender");

    userImg.src = users[curId].image;
    userName.innerHTML=users[curId].name;
    userGender.innerHTML = users[curId].gender;
}

function randomUser(){
    fetch("https://www.randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
         const userImg = document.getElementById("user-img");
        const userName = document.getElementById("username");
        const userGender = document.getElementById("usergender");

        userImg.src = data.results[0].picture.large;
        userName.innerHTML = data.results[0].name.first +" "+ data.results[0].name.last;
        userGender.innerHTML = data.resulst[0].gender;
    })
    .catch(function(err){
        console.log(err.message);
    })
}
function myrandomUser(){
    fetch("http://localhost:3000/api/users/random-user")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
         const userImg = document.getElementById("user-img");
        const userName = document.getElementById("username");
        const userGender = document.getElementById("usergender");

        userImg.src = data.image;
        userName.innerHTML = data.name;
        userGender.innerHTML = data.gender;
    })
    .catch(function(err){
        console.log(err.message);
    })
}