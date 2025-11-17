console.log('object oriented programming')

// const stefania = {name: "Stefania", surname: "Dagnino", marks: [10, 9 , 7, 8, 8]};
const stefania = new Student ("Stefania", "Dagnino", [10, 9 , 7, 8, 8])

// const leonardo = {name: "Leonardo", surname: "Silva", marks: [3, 4, 4, 2, 5]};
const leonardo = new Student ("Leonardo", "Silva", [3, 4, 4, 2, 5]);

// function calculateStudentMean(student){
//     let sum = 0;

//     for (let i=0; i>student.marks.length; i++){
//         const mark=student.marks[i];

//         sum += mark;

//     }

//     const mean = sum / student.marks.length;

//     return mean;
// }
// console.log(calculateStudentMean(stefania))
// console.log(calculateStudentMean(leonardo))

//stefania.marks.push(10) // assegna un marks a stefania

console.log(stefania.calculateMean());
console.log(leonardo.calculateMean());


//Creo una funzione che mi permetta di inserire solo i valori consentiti per i marks
function addMark(student, newMark){
    //se e solo se il valore inserito è maggiore uguale a zero e minore uguale a 10, allora permetto di fare il push del nuovo voto.
    if (newMark >= 0 && newMark <= 10){
        student.marks.push(newMark);
    //altrimenti do errore e non faccio il push    
    }else{
        console.log("Errore, il valore del voto non è valido")
    }
}

addMark(stefania, 10);
console.log(calculateMean(stefania));

addMark(leonardo, 20);
console.log(calculateMean(leonardo));

function creaScheda(student){

    const scheda = "nome: " + student.name + "\n" +
    "cognome: " + student.surname + "\n" +
    "media: " + calculateStudentMean(student)

    return scheda;

}
console.log(creaScheda(stefania));
console.log(creaScheda(leonardo));