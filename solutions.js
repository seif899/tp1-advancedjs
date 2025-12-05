// Solutions TP1 JavaScript Avancé

// Partie 1
var a = 1; let b = 2; const c = 3;
{
    var a = 10;
    let b = 20;
    console.log("Inside block:", a, b, c);
}
console.log("Outside block:", a, b, c);

const somme = (a, b) => a + b;

const user = { name: "Noor", age: 10, city: "Tunis" };
const { name, age } = user;

const fusion = [...[1,2,3], ...[4,5,6]];
const copie = { ...{a:1,b:2}, b:99 };

// Partie 2
const livre = { titre:"1984", auteur:"George Orwell", annee:1949,
    getInfo(){ return `${this.titre} (${this.annee}), écrit par ${this.auteur}`;}
};

class Etudiant{
    constructor(nom,note){ this.nom=nom; this.note=note;}
    getMention(){
        if(this.note>=16) return "Très bien";
        if(this.note>=14) return "Bien";
        if(this.note>=10) return "Passable";
        return "Échec";
    }
}

const notes=[12,5,17,9,20];
const moyenne=notes.reduce((a,n)=>a+n,0)/notes.length;
const decroissant=[...notes].sort((a,b)=>b-a);
const reussites=notes.filter(n=>n>=10);

// Partie 3
const wait = ms => new Promise(r=>setTimeout(r,ms));
async function telechargement(){
    console.log("Début"); await wait(2000); console.log("Fin");
}

// API
async function loadPosts(){
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await res.json();
    posts.slice(0,5).forEach(p=>console.log(p.title));
}
