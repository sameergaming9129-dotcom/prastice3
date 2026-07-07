// button click karne pe console main print karna ki button clicked 

// const loginBtn = document.querySelector(".login-btn");
// const emailInput = document.querySelector("#email");
// const passwordInput = document.querySelector("#password");


// loginBtn.addEventListener("click", (e) => {
//     e.preventDefault();
//     console.log("You clicked button");
// })

// loginBtn.addEventListener("click", () => {
//     console.log(emailInput.value);
//     console.log(passwordInput.value);

// })

const loginBtn = document.querySelector(".login-btn");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const message = document.querySelector(".message");


loginBtn.addEventListener("click", (e) => {

   const emailValue = emailInput.value.trim();
   const passwordValue = passwordInput.value.trim();

    e.preventDefault();
    console.log("button clicked")

    console.log(emailInput.value);
    console.log(passwordInput.value);




    if(emailInput.value === "") {
        console.log("Please Enter Email".trim());
        message.textContent = "Please Enter Email";
    } else if(passwordInput.value === "") {
        console.log("Please Enter Password");
        message.textContent = "Please Enter Password";
    } else {
        console.log("Login Successful");

    }
})

