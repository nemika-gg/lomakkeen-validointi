const lomake = document.getElementById("lomake");

lomake.addEventListener("submit", function (event) {
    event.preventDefault();

    let oikein = true;

    let kayttajaId = document.getElementById("kayttajaId");
    let salasana = document.getElementById("salasana");
    let nimi = document.getElementById("nimi");
    let osoite = document.getElementById("osoite");
    let maa = document.getElementById("maa");
    let postinumero = document.getElementById("postinumero");
    let sahkoposti = document.getElementById("sahkoposti");

    // Käyttäjä ID
    if (kayttajaId.value.length < 6) {
        document.getElementById("kayttajaIdVirhe").textContent =
            "Käyttäjä ID pitää olla vähintään 6 merkkiä.";
        kayttajaId.classList.add("punainen");
        oikein = false;
    } else {
        document.getElementById("kayttajaIdVirhe").textContent = "";
        kayttajaId.classList.remove("punainen");
    }

    // Salasana
    if (salasana.value.length < 6 ||
        !/[a-zA-Z]/.test(salasana.value) ||
        !/[0-9]/.test(salasana.value) ||
        !/[!@€£$%&?#]/.test(salasana.value)) {

        document.getElementById("salasanaVirhe").textContent =
            "Salasanassa pitää olla vähintään 6 merkkiä, kirjain, numero ja erikoismerkki.";
        salasana.classList.add("punainen");
        oikein = false;
    } else {
        document.getElementById("salasanaVirhe").textContent = "";
        salasana.classList.remove("punainen");
    }

    // Nimi
    if (nimi.value.trim() === "") {
        document.getElementById("nimiVirhe").textContent = "Nimi on pakollinen.";
        nimi.classList.add("punainen");
        oikein = false;
    } else {
        document.getElementById("nimiVirhe").textContent = "";
        nimi.classList.remove("punainen");
    }

    // Osoite
    if (osoite.value.trim() === "") {
        document.getElementById("osoiteVirhe").textContent = "Osoite on pakollinen.";
        osoite.classList.add("punainen");
        oikein = false;
    } else {
        document.getElementById("osoiteVirhe").textContent = "";
        osoite.classList.remove("punainen");
    }

    // Maa
    if (maa.value === "") {
        document.getElementById("maaVirhe").textContent = "Valitse maa.";
        oikein = false;
    } else {
        document.getElementById("maaVirhe").textContent = "";
    }

    // Postinumero
    if (!/^[0-9]{5}$/.test(postinumero.value)) {
        document.getElementById("postinumeroVirhe").textContent =
            "Postinumerossa pitää olla 5 numeroa.";
        postinumero.classList.add("punainen");
        oikein = false;
    } else {
        document.getElementById("postinumeroVirhe").textContent = "";
        postinumero.classList.remove("punainen");
    }

    // Sähköposti
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sahkoposti.value)) {
        document.getElementById("sahkopostiVirhe").textContent =
            "Sähköposti ei ole oikeassa muodossa.";
        sahkoposti.classList.add("punainen");
        oikein = false;
    } else {
        document.getElementById("sahkopostiVirhe").textContent = "";
        sahkoposti.classList.remove("punainen");
    }

    // Sukupuoli
    let sukupuoli = document.querySelector('input[name="sukupuoli"]:checked');

    if (sukupuoli === null) {
        document.getElementById("sukupuoliVirhe").textContent =
            "Valitse sukupuoli.";
        oikein = false;
    } else {
        document.getElementById("sukupuoliVirhe").textContent = "";
    }

    // Kieli
    let kieli = document.querySelector('input[name="kieli"]:checked');

    if (kieli === null) {
        document.getElementById("kieliVirhe").textContent =
            "Valitse kieli.";
        oikein = false;
    } else {
        document.getElementById("kieliVirhe").textContent = "";
    }


    if (oikein === true) {
        document.getElementById("onnistui").textContent =
            "Lomake tarkistettu onnistuneesti!";
    } else {
        document.getElementById("onnistui").textContent = "";
    }
});