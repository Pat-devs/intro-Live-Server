// Dette er en kode kommentar i javascript

// 1. Få cosolen til å skrive ut noe text...

console.log("Hei", "hadet");

// oppsummering: For å skrive ut til konsollen, så bruker vi console-objektet, og derfra funksjonen .log
// viktig: husk å legge text inni "" eller '' 


// 2. for å finne et element på nettsiden kan vi bruke querySelector:

// f.eks: overskriv tekst verdien til noe annet
// document.querySelector("h1").textContent = "aoidjgoidjgoirjg"

// 3. vi skal få knappen til å gjøre noe:
// Steg 1: finn knappen i body
// Steg 2: få den til å skrive "hei" i consollen

// document.querySelector("button").textContent = "virk!"

// Få knappen til å gjøre noe (legg til en "event listener")
document.querySelector("button").addEventListener("click", minFunksjon);


// lag en funksjon
function minFunksjon() {
    console.log("Yo!!");
}



// først: lag counter variablen:
let counter = 0;
let direction = "up"


// Få knappen til å gjøre noe (legg til en "event listener")
document.querySelector("button").addEventListener("click", minFunksjon);


// lag en funksjon
function minFunksjon() {

    if (counter < 11) {
        counter = counter + 1;
        console.log(counter);
    }
    else {
        counter = counter - 1;
        console.log(counter);
    }
}

// variabel typer, 
// base types (text eller tall)
let greeting = "God morgen!"
let age = 500;
let percentage = 0.5;

// "advanced" variables (can have many things)
// lister, arrays, også kjent som "collections"

// lage et array
let cities = ["Porsgrunn", "Skien", "Oslo"]

console.log(cities[1]);

// objekter (key-value pairs)

let person = {
    name: "Patryk",
    city: "Porsgrunn",
    country: "Norway",
    age: 46,
    isOnline: false
}

person.isOnline = !person.isOnline
person.isOnline = !person.isOnline

console.log(person.isOnline)