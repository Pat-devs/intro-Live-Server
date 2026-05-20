



// Få knappen til å gjøre noe (legg til en "event listener")
document.querySelector("button").addEventListener("click", minFunksjon);

// objekter (key-value pairs)

let person = {
    name: "Patryk",
    city: "Porsgrunn",
    country: "Norway",
    age: 46,
    isOnline: false
}

// lag en funksjon
function minFunksjon() {
    let messageTemplate = person.name + " is ";
    if (person.isOnline == true) {
        messageTemplate += "online"
        document.querySelector("button").style = "background-color: green;"
    }
    else {
        messageTemplate += "offline"
        document.querySelector("button").style = "background-color: red;"
    }
    
    person.isOnline = !person.isOnline

    console.log(messageTemplate)
}


let dice = Math.random() * 20;

console.log("Result: " + dice)

if (dice > 9 && dice < 16) {
    console.log("its in the range between 10-15 ")
}