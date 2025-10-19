let inputValue = document.querySelector("input");
let button = document.querySelector("button");

button.addEventListener("click", function() {
    let char =  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+{}|:<>?-=[];',./`~";
let passLength = 10;
let password ="";
for(let i = 1; i<passLength; i++){
    let randomChar = Math.floor(Math.random() * char.length);
    password += char[randomChar];
    document.querySelector("input").value = password;
}
inputValue.value = password;
});