function showMessage() {
    var name = document.getElementById("nameInput").value;

    if (name === "") {
        alert("Please type your name first 🥺");
    } else {
        document.getElementById("page1").classList.add("hidden");
        document.getElementById("page2").classList.remove("hidden");
        document.getElementById("greeting").innerHTML = 
            "I'm really sorry, " + name + " 💗";
    }
}

function forgive() {
    var finalMsg = document.getElementById("finalMessage");
    finalMsg.classList.remove("hidden");
    finalMsg.innerHTML = 
        "Thank you for forgiving me. I love you so much!";
}
