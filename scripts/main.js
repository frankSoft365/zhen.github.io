const myImage = document.querySelector("img");
myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");
    if (mySrc === "images\\xitorari.jpg") {
        myImage.setAttribute("src", "images\furina.jpg");
    } else {
        myImage.setAttribute("src", "images\\xitorari.jpg");
    }
});
const myButton = document.querySelector("button");
const myH1 = document.querySelector("h1");
if (! localStorage.getItem("name")) {
    setUserName();  
} else {
    const storedName = localStorage.getItem("name");
    myH1.textContent = `traveller : ${storedName}`;
}
function setUserName() {
    const myName = prompt("Please enter your name", "A traveller");
    if (! myName) {
        setUserName();              
    } else {
        localStorage.setItem("name", myName);
        myH1.textContent = `traveller : ${myName}`;
    }
}
myButton.addEventListener("click", () => {
    setUserName();
});