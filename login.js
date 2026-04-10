let users = [
  {username: "nanu", password: "1234"},
  {username: "alex", password: "pass123"},
    {username: "veeru", password: "2007"}
];

function login(){
  let user = document.getElementById("username").value.trim();
  let pass = document.getElementById("password").value.trim();

  let valid = users.find(u => u.username === user && u.password === pass);

  if(valid){
    window.location.href = "home.html";
  } else {
    alert("Invalid login ");
  }
}