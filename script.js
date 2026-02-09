//ID
const title = document.getElementById("title");
const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const output = document.getElementById("output");

//Selector
const description = document.querySelector(".description");
const button = document.querySelector("#btnClick");

//Event Handler
button.addEventListener("click", function() {
    //Visual Content
    button.textContent = "Clicked!";

    let name = nameInput.value;
    let age = ageInput.value;

    output.innerHTML = "<p style='color: green;' class=>Button was clicked!</p>";

    //loose equality
    if(age == 18) {
        output.innerHTML += "<p style='color: blue;' class='ot'>You are 18 years old.</p>";
    } else{
        output.innerHTML += "<p style='color: red;' class='ot'>You are not 18 years old.</p>";
    }

    //strict equality
    if(age === "18") {
        output.innerHTML += "<p style='color: blue;' class='ot'>You are exactly 18 years old(STRICT).</p>";
    } else{
        output.innerHTML += "<p style='color: red;' class='ot'>You are not exactly 18 years old(STRICT).</p>";
    }

    if (name != "") {
        output.innerHTML += "<p style='color: purple;' class='ot'>Hello " + name + ", you are " + age + " years old</p>";
    }else {
        output.innerHTML += "<p style='color: orange;' class='ot'>Please enter your name.</p>";
    }
});
