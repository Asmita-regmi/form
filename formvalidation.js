let fname_inp = document.getElementById('fname');
let fname_msg = document.getElementById('fname_msg');

function fname_validation() {
    let fname = fname_inp.value;
    if (!fname.match(/^[a-z]+$/)) {
        fname_msg.innerHTML = "Name must only be alphabet";
        fname_msg.style.color = "red";
        return false;
    } else {
        fname_msg.innerHTML = "Valid First Name";
        fname_msg.style.color = "green";
    }
}

fname_inp.addEventListener("keyup", fname_validation);

let phone_inp = document.getElementById('phone');
let phone_msg = document.getElementById('phone_msg');

function phone_validation() {
    let phone = phone_inp.value;
    if (!phone.match(/^[0-9]+$/)) {
        phone_msg.innerHTML = "Phone must only be numeric";
        phone_msg.style.color = "red";
        return false;
    } 
    else if(!phone.match(/^.{10}$/)){
        phone_msg.innerHTML = "phone number must contain 10 numbers";
        phone_msg.style.color = "red";
        return false;
    }
    else {
        phone_msg.innerHTML = "Valid phone number";
        phone_msg.style.color = "green";
    }
}

phone_inp.addEventListener("keyup", phone_validation);

let age_inp = document.getElementById('age');
let age_msg = document.getElementById('age_msg');

function age_validation() {
    let age = age_inp.value;
    if (!age.match(/^[0-9]+$/)) {
        age_msg.innerHTML = "Age must only be numeric";
        age_msg.style.color = "red";
        return false;
    } 
    else if(age>100){
        age_msg.innerHTML = "Age must be below 100";
        age_msg.style.color = "red";
        return false;
    }
    else if(age<=16){
        age_msg.innerHTML = "Age must be above 16";
        age_msg.style.color = "red";
        return false;
    }
    else 
    {
        age_msg.innerHTML = "Valid age number";
        age_msg.style.color = "green";
    }
}

age_inp.addEventListener("keyup", age_validation);

let email_inp = document.getElementById('email');
let email_msg = document.getElementById('email_msg');

function email_validation() {
    let email = email_inp.value;
    if (!email.match(/^[a-zA-Z0-9._+]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/)) {
        email_msg.innerHTML = "Email must follow the correct pattern.";
        email_msg.style.color = "red";
        return false;
    } else {
        email_msg.innerHTML = "Valid email!";
        email_msg.style.color = "green";
    }
}

email_inp.addEventListener("keyup", email_validation);

let password_inp = document.getElementById('password');
let password_msg = document.getElementById('password_msg');

function password_validation() {
    let password = password_inp.value;
    let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;

    if (!password.match(passwordPattern)) {
        password_msg.innerHTML = "Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, one number, and one special character.";
        password_msg.style.color = "red";
        return false;
    } else {
        password_msg.innerHTML = "Valid password!";
        password_msg.style.color = "green";
    }
}

password_inp.addEventListener("keyup", password_validation);


function  form_validation(){
    if((foem_validation()&& phone_validation()&& age_validation()&& email_validation()&& password_validation))
    {
        return true 
    }
    else{
        return false
    }


}