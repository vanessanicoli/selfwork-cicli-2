// Scrivi un programma che stampi dei numeri da 1 a 20 ma solo quelli pari. Di tutti i numeri dispari, invece, calcola anche la media e stampala a schermo.

let sum = 0;
let count = 0;

for(let i=1; i<=20; i++){
    if(i%2==0){
        console.log(i);
    }
    else {
        sum += i;       
        count++; 
    }
}

let media = sum / count;
console.log(`La media dei numeri dispari è: ${media}`);