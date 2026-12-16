alert("Hello from Js");

var users = [
    {
        name: "John Doe",
        gender: "Male",
        image: "john.png"
    },
    {
    name: "Jane Doe",
    gender: "Female",
    image: "jane.png"
    }
];

var curId = 0;

function toggleUser() {
    curId = 1-curId;

    var username = document.getElementById("user-name");
    var usergender = document.getElementById("user-gender");
    var userimage = document.getElementById("user-image");

    username.innerHTML = users[curId].name;
    usergender.innerHTML = users[curId].gender;
    userimage.src = users[curId].image;
}

function randomUser() {
    fetch('https://randomuser.me/api/')
    .then(function(res) {
        return res.json();
    })
    .then(function(data) {
         var username = document.getElementById("user-name");
         var usergender = document.getElementById("user-gender");
         var userimage = document.getElementById("user-image");

         username.innerHTML = data.result[0].name.first + " " + data.result[0].name.last;
         usergender.innerHTML = data.result[0].gender;
         userimage.src = data.result[0].picture.large;
    })
    .catch(function(err) {
        console.log("Error occurred: ",err);

    });
}