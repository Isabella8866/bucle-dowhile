var numeroSecreto= 42;
var intento;

do{
    intento = ParseInt (prompt ("Ingrese un numero (1-100)"));

    if (intento < numeroSecreto){
        alert ("El numero es mas grande, intenta de nuevo");
    } 
    else (intento > numeroSecreto ){
        alert("El numero es menor, intenta de nuevo");
    }
} while (intento !== numeroSecreto);
 alert ("¡Adivinaste el numer! El numero secreto es" + numeroSecreto);