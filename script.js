
function validateForm() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let email = document.getElementById("email").value;
    let school = document.getElementById("school").value;
    
    let genderMale = document.getElementById("male").checked;
    let genderFemale = document.getElementById("female").checked;

    let l1 = document.getElementById("level1").checked;
    let l2 = document.getElementById("level2").checked;
    let l3 = document.getElementById("level3").checked;

    // Validation
    if (name === "") {
        alert("Veuillez entrer votre nom complet.");
        return false ;
    }

    if (age === "" || age <= 19) {
        alert("Veuillez entrer un âge valide.");
        return false;
    }

    if (email === "") {
        alert("Veuillez entrer votre adresse email.");
        return false;
    }

    //test mail 
    if (!email.includes("@") || !email.includes(".")) {
        alert("Veuillez entrer une adresse email valide.");
        return false;
    }
    //test radio 
    if (!genderMale && !genderFemale) {
        alert("Veuillez choisir votre genre.");
        return false;
    }
    //test
    if (school === "") {
        alert("Veuillez choisir votre université.");
        return false;
    }
    //test 
    if (!l1 && !l2 && !l3) {
        alert("Veuillez choisir votre niveau (1ère, 2ème ou 3ème année).");
        return false;
    }
    alert("Formulaire envoyé avec succès !");
}
