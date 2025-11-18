//1. CONTAR EL NÚMERO TOTAL DE PALABRAS 

//Regla: una palabra termina cuando hay un espacio " " o un salto de línea.
//Ejemplo entrada: "Hola mundo desde Quito"
// Salida: "Número de palabras: 4"

function contarPalabras(){
    let frase=prompt("Ingrese una frase:");
    let contador=1;

    for(let i=0;i<frase.length -1;i++){
        if(frase[i]===" " && frase[i+1] !==" "){
            contador++;
        }       
    }
    console.log("Número de palabras: " + contador); 
}
contarPalabras();


//2. CONTAR LOS SIGNOS DE PUNTUACIÓN

//Contar: .,;:!?¿¡"
// Ejemplo entrada: "Hola, ¿cómo estás?"
// Salida: "Signos de puntuación: 3"

function ContarSignos(){
    let frase=prompt("Ingrese una frase:");
    let signos= ".,;:!?¿¡\"";
    let contador=0;

    for(let i=0;i<frase.length;i++){
        if(signos.includes(frase[i])){
            contador++;
        }       
    }
    console.log("Signos de puntuación: " + contador); 
}   
ContarSignos();


// 3. CONTAR VOCALES

// Contar: a,e,i,o,u (mayúsculas y minúsculas)
//Ejemplo entrada: "Educación"
//Salida: "Cantidad de vocales: 5"

function ContarVocales(){
    let frase=prompt("Ingrese una frase:");
    let vocales= "aeiouAEIOU";
    let contador=0;
    for(let i=0;i<frase.length;i++){
        if(vocales.includes(frase[i])){
            contador++;
        }       
    }
    console.log("Cantidad de vocales: " + contador); 
}   
ContarVocales();


// 4. CONTAR CONSONANTES

//Letras alfabéticas que no sean vocales.
//Ejemplo entrada: "Hola"
//Salida: "Cantidad de consonantes: 2"

function ContarConsonantes(){
    let frase=prompt("Ingrese una frase:");
    let contador=0;
    for(let i=0;i<frase.length;i++){
        let c = frase[i].toLowerCase();
        if((c >= 'a' && c <= 'z') && !"aeiou".includes(c)){
            contador++;
        }   
    }
    console.log("Cantidad de consonantes: " + contador); 
}   
ContarConsonantes();


// 5. CONTAR LOS DÍGITOS

// Caracteres numéricos 0–9.
//  Ejemplo entrada: "Mi clave es 1234"
// Salida: "Cantidad de dígitos: 4"

function ContarDigitos(){
    let frase=prompt("Ingrese una frase:");
    let contador=0;
    for(let i=0;i<frase.length;i++){
        if(frase[i] >= '0' && frase[i] <= '9'){
            contador++;
        }       
    }
    console.log("Cantidad de dígitos: " + contador); 
}
ContarDigitos();


// 6. CONTAR PALABRAS QUE EMPIEZAN CON MAYÚSCULA

//Detectar la primera letra de cada palabra.
// Ejemplo entrada: "Hola mundo Bonito"
// Salida: "Palabras con mayúscula inicial: 2"

function ContarMayusculas(){
    let frase=prompt("Ingrese una frase:");
    let contador=0;
    for(let i=0;i<frase.length;i++){
        if(i===0 && frase[i] >= 'A' && frase[i] <= 'Z'){
            contador++;
        }   
        if(frase[i]===" " && (i+1)<frase.length){
            if(frase[i+1] >= 'A' && frase[i+1] <= 'Z'){
                contador++;
            }   
        }    
    }       
    console.log("Palabras con mayúscula inicial: " + contador); 
}   
ContarMayusculas();


// 7. CONTAR PALABRAS QUE EMPIEZAN EN MINÚSCULA

//Igual que el anterior, pero verificando minúscula.
//Ejemplo entrada: "hola Mundo bonito"
//  Salida: "Palabras con minúscula inicial: 2"

function ContarMinusculas(){
    let frase=prompt("Ingrese una frase:");
    let contador=0;
    for(let i=0;i<frase.length;i++){
        if(i===0 && frase[i] >= 'a' && frase[i] <= 'z'){
            contador++;
        }   
        if(frase[i]===" " && (i+1)<frase.length){
            if(frase[i+1] >= 'a' && frase[i+1] <= 'z'){
                contador++;
            }   
        }    
    }   
    console.log("Palabras con minúscula inicial: " + contador); 
}   
ContarMinusculas();


// 8. CONTAR PÁRRAFOS

//Un párrafo termina con salto de línea \n.
//Ejemplo entrada:
//Hola mundo
//Esto es un segundo párrafo
//Salida: "Número de párrafos: 2"

function ContarParrafos(){
    let frase=prompt("Ingrese una frase (use \\n para saltos de línea):");
    let contador=1; 
    for(let i=0;i<frase.length;i++){
        if(frase[i]==="\n"){
            contador++;
        }   
    }    
    console.log("Número de párrafos: " + contador); 
}   
ContarParrafos();

// 9. INVERTIR EL TEXTO COMPLETO

//Construir un nuevo texto recorriendo la cadena desde el final hasta el inicio.
//Ejemplo entrada: "Hola"
//Salida: "aloH"

function InvertirTexto(){
    let frase=prompt("Ingrese una frase:");
    let textoInvertido="";
    for(let i=frase.length -1;i>=0;i--){
        textoInvertido = textoInvertido + frase[i];
    }   
    console.log("Texto invertido: " + textoInvertido);
}
InvertirTexto();


// 10. CONTAR TODOS LOS CARACTERES

//Contar absolutamente todo: letras, números, signos, espacios.
// Ejemplo entrada: "Hola 123!"
//Salida: "Total de caracteres: 9"

function ContarCaracteres(){
    let frase=prompt("Ingrese una frase:");
    let contador=0; 
    for(let i=0;i<frase.length;i++){
        contador++;  
    }
    console.log("Total de caracteres: " + contador); 
}   
ContarCaracteres();


//11. BUSCAR UNA PALABRA EN EL TEXTO
// En un texto
//Debe pedir una palabra a buscar.
// mostrar si la palabra existe o no en el texto.
//Ejemplo:
//  Texto: "Me gusta programar en JavaScript"
// Palabra: "programar"
// Salida: "La palabra 'programar' sí se encuentra en el texto."

function BuscarPalabra(){
    let frase=prompt("Ingrese una frase:");
    let palabraBuscar=prompt("Ingrese la palabra a buscar:");
    if(frase.includes(palabraBuscar)){
        console.log("La palabra '" + palabraBuscar + "' sí se encuentra en el texto.");
    }
    else{
        console.log("La palabra '" + palabraBuscar + "' no se encuentra en el texto.");
    }   
}
BuscarPalabra();


// 12. CONTAR UN CARÁCTER EN EL TEXTO
//Entrada: pedir uan frase
//Salida: número de veces que aparece.
//Ejemplo: Texto: "Hola mundo"
// Carácter: "o"
//  Salida: "El carácter 'o' aparece 2 veces."

function ContarCaracterTexto (){    
    let frase=prompt("Ingrese una frase:");
    let caracterBuscar=prompt("Ingrese el carácter a contar:");
    let contador=0;
    for(let i=0;i<frase.length;i++){
        if(frase[i]===caracterBuscar){
            contador++;
        }
    }
    console.log("El carácter '" + caracterBuscar + "' aparece " + contador + " veces.");
}
ContarCaracterTexto ();


// 13. CONTAR CARACTERES EN POSICIONES PARES 
//Entrada: Ingresar frase.
//  Recorrer la cadena y contar caracteres en índices pares (0, 2, 4, …).
// Ejemplo: Texto: "Hola"
//  Índices: H(0), o(1), l(2), a(3)
// Salida: "Caracteres en posiciones pares: 2"

function ContarCaracteresPares(){
    let frase= prompt("Ingrese una frase:");
    let contador=0;
    for(let i=0;i<frase.length;i++){
        if(i % 2 === 0){
            contador++;
        }
    }
    console.log("Caracteres en posiciones pares: " + contador); 
}   
ContarCaracteresPares();


// 14. CONTAR CARACTERES EN POSICIONES IMPARES
// Igual que el anterior, pero en índices impares (1, 3, 5, …).
// Ejemplo: Texto: "Hola"
// Índices: H(0), o(1), l(2), a(3)
// Salida: "Caracteres en posiciones impares: 2"

function ContarCaracteresImpares(){
    let frase= prompt("Ingrese una frase:");
    let contador=0;
    for(let i=0;i<frase.length;i++){
        if(i % 2 !== 0){
            contador++;
        }
    }
    console.log("Caracteres en posiciones impares: " + contador); 
}
ContarCaracteresImpares();


// 15. AÑADIR UN TEXTO AL INICIO AL FINAL
//Entrada: Ingresar frase
//Salida: mostrar el texto con el fragmento añadido al inicio y al final.
//Ejemplo: Texto: "Aprender programación"
//  Fragmento: "Hoy"
//  Salida:
// Al inicio: "Hoy Aprender programación"
//  Al final: "Aprender programación Hoy"

function AñadirTextoInicioFinal(){
    let frase= prompt("Ingrese una frase:");
    let fragmento= prompt("Ingrese un fragmento a añadir:");
    let Inicio= fragmento + " " + frase;
    let Final= frase + " " + fragmento;
    console.log("Al inicio: " + Inicio);
    console.log("Al final: " + Final);
}
AñadirTextoInicioFinal();