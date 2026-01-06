const tresc = document.getElementById("tresc");
const wyszukiwarka = document.getElementById("wyszukiwarka");
const tryby = document.getElementById("tryby");

function loadContent(section) {
    switch (section) {
        case "glowna":
            tresc.innerHTML = "<h2>Strona główna</h2><p>Promocje, nowości i inne cuda.</p>";
            break;
        case "produkty":
            tresc.innerHTML = "<h2>Produkty</h2><p>Lista produktów dostępnych w przyszłości.</p>";
            break;
        case "o_nas":
            tresc.innerHTML = "<h2>O nas</h2><p>Sklep powstał, przy pomocy...</p>";
            break;
        case "kontakt":
            tresc.innerHTML = "<h2>Kontakt</h2><p>Napisz, zadzwoń, wyślij gołębia.</p>";
            break;
    }
}

function showCart() {
    tresc.innerHTML = "<h2>Koszyk</h2><p>Twój koszyk jest pusty.</p>";
}

wyszukiwarka.addEventListener("input", () => {
    const query = wyszukiwarka.value;
    tresc.innerHTML = `<h2>Wyniki wyszukiwania</h2><p>Szukasz: <strong>${query}</strong></p>`;
});

tryby.addEventListener("click", () => { 
    document.body.classList.toggle("dark"); 
    if (document.body.classList.contains("dark")) { 
        tryby.textContent = "☀️";  
    } else { 
        tryby.textContent = "🌙"; 
    } 
});