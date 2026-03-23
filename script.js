function validateForm(){

var name=document.getElementById("name").value;
var email=document.getElementById("email").value;
var pass=document.getElementById("password").value;
var confirm=document.getElementById("confirm").value;

if(name=="" || email=="" || pass==""){
alert("All fields required");
return false;
}

if(pass!=confirm){
alert("Passwords do not match");
return false;
}

alert("Registration Successful");
return true;

}