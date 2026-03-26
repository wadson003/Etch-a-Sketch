const  container = document.querySelector('#container');
const button_configuration = document.querySelector('#button_configuration')

function creationGrille(taille) {
    container.innerHTML ='';



const taillecarre = 600 / taille;

for (let i=0; i < taille*taille; i++) {
    const div = document.createElement('div');
    div.classList.add('carre')


div.style.width = `${taillecarre}px`;
div.style.height = `${taillecarre}px`;

div.addEventListener('mouseover', () =>{
    div.style.backgroundColor = 'black';
});


container.appendChild(div);
}
}

btn_configuration.addEventListener('click',() =>{
    let nouvelletaille = prompt("Combien de carres par cote? (Max 100)");

    nouvelletaille= parseInt(nouvelletaille);
    if (nouvelletaille > 0 && nouvelletaille<= 100){
        creationGrille(nouvelletaille);
    }else{
        alert("Veuillez entrer un nombre entre 1 et 100.");
    }
})

creationGrille(16);