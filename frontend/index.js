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
