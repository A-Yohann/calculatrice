function afficher(valeur) {
    document.getElementById("output").value += valeur;
}

function effacer() {
    document.getElementById("output").value = "";
}

function calculer() {
    try {
        let expression = document.getElementById("output").value;
        let resultat = eval(expression);
        document.getElementById("output").value = expression + " = " + resultat;
    } catch (e) {
        document.getElementById("output").value = "Erreur";
    }
}
