// Fonctions de manipulation de chaînes :

// une fonction qui inverse une chaîne donnée
function inverserChaine(chaine) {
    return chaine.split('').reverse().join('');
}
console.log(inverserChaine("bonjour")); // affiche "ruojnob"


// une fonction qui compte le nombre de caractères dans une chaîne
function compterCaracteres(chaine) { // on incémente d'abord et on vérifie après
    return chaine.length;
}

console.log(compterCaracteres("bonjour")); // affiche 7
// autre méthode possible pour une fonction qui compte le nombre de caractères dans une chaîne
function compterCaracteresAlternative(chaine) {
    let compteur = 0;
    for (let caractere of chaine) {
        compteur++;
    }
    return compteur;
}
console.log(compterCaracteresAlternative("bonjour")); // affiche 7


// une fonction qui met en majuscule la première lettre de chaque mot d'une phrase
function mettreMajusculePremiereLettre(phrase) {
    return phrase.split(' ')
    .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1))
    .join(' ');
}
console.log(mettreMajusculePremiereLettre("bonjour le monde")); // affiche "Bonjour Le Monde"


// Fonctions de tableau :
// fonction pour trouver les valeurs maximales et minimales dans un tableau de nombres
function trouverMaxMin(tableau) {
    return {
        maximum: Math.max(...tableau),
        minimum: Math.min(...tableau)
    };
}
console.log(trouverMaxMin([3, 1, 4, 1, 5, 9])); // affiche { maximum: 9, minimum: 1 }



// une fonction qui calcule la somme de tous les éléments d'un tableau
function sommeTableau(tableau) {
    return tableau.reduce((accumulateur, valeur) => accumulateur + valeur, 0);
}
console.log(sommeTableau([1, 2, 3, 4])); // affiche 10


// une fonction qui filtre les éléments d'un tableau en fonction d'une condition donnée
function filtrerTableau(tableau, condition) {
    return tableau.filter(condition);
}
console.log(filtrerTableau([1, 2, 3, 4, 5], nombre => nombre > 2)); // affiche [3, 4, 5]


// Fonctions mathématiques :

// une fonction pour vérifier si un nombre est premier ou non
function estPremier(nombre) {
    if (nombre <= 1) return false;
    for (let i = 2; i <= Math.sqrt(nombre); i++) {
        if (nombre % i === 0) return false;
    }
    return true;
}
console.log(estPremier(7)); // affiche true


// une fonction qui calcule la factorielle d'un nombre donné
function factorielle(n) {
    if (n < 0) return undefined;
    if (n === 0 || n === 1) return 1;
    return n * factorielle(n - 1);
}
console.log(factorielle(5)); // affiche 120


// une fonction pour générer la suite de Fibonacci jusqu'à un nombre donné de termes

function fibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    let suite = [0, 1];
    for (let i = 2; i < n; i++) {
        suite.push(suite[i - 1] + suite[i - 2]);
    }
    return suite;
}
console.log(fibonacci(7)); // affiche [0, 1, 1, 2, 3, 5, 8]

