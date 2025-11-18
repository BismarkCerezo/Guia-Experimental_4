// -------------------------------
// FUNCIÓN PRINCIPAL: analizar()
// -------------------------------
// Lee el textarea, ejecuta TODAS tus funciones
// y muestra los resultados en el <div id="resultados">
function analizar() {
    let texto = document.getElementById("entrada").value;
    let salida = "";

    salida += contarPalabras(texto) + "<br>";
    salida += ContarSignos(texto) + "<br>";
    salida += ContarVocales(texto) + "<br>";
    salida += ContarConsonantes(texto) + "<br>";
    salida += ContarDigitos(texto) + "<br>";
    salida += ContarMayusculas(texto) + "<br>";
    salida += ContarMinusculas(texto) + "<br>";
    salida += ContarParrafos(texto) + "<br>";
    salida += InvertirTexto(texto) + "<br>";
    salida += ContarCaracteres(texto) + "<br>";

    // Estas 3 necesitan datos extra → te pongo valores por defecto.
    // Si luego quieres botones o inputs extra, lo añadimos.
    salida += BuscarPalabra(texto, "a") + "<br>";
    salida += ContarCaracterTexto(texto, "a") + "<br>";

    salida += ContarCaracteresPares(texto) + "<br>";
    salida += ContarCaracteresImpares(texto) + "<br>";

    salida += AñadirTextoInicioFinal(texto, "Hoy") + "<br>";

    document.getElementById("resultados").innerHTML = salida;
}



// -----------------------------------------
// ADAPTACIÓN DE TODAS TUS FUNCIONES
// -----------------------------------------

function contarPalabras(frase){
    let contador = 1;
    for(let i=0;i<frase.length -1;i++){
        if(frase[i]===" " && frase[i+1] !==" "){
            contador++;
        }
    }
    return "Número de palabras: " + contador;
}

function ContarSignos(frase){
    let signos= ".,;:!?¿¡\"";
    let contador=0;
    for(let i=0;i<frase.length;i++){
        if(signos.includes(frase[i])){
            contador++;
        }
    }
    return "Signos de puntuación: " + contador;
}

function ContarVocales(frase){
    let vocales= "aeiouAEIOU";
    let contador=0;
    for(let i=0;i<frase.length;i++){
        if(vocales.includes(frase[i])){
            contador++;
        }
    }
    return "Cantidad de vocales: " + contador;
}

function ContarConsonantes(frase){
    let contador=0;
    for(let i=0;i<frase.length;i++){
        let c = frase[i].toLowerCase();
        if((c >= 'a' && c <= 'z') && !"aeiou".includes(c)){
            contador++;
        }
    }
    return "Cantidad de consonantes: " + contador;
}

function ContarDigitos(frase){
    let contador=0;
    for(let i=0;i<frase.length;i++){
        if(frase[i] >= '0' && frase[i] <= '9'){
            contador++;
        }
    }
    return "Cantidad de dígitos: " + contador;
}

function ContarMayusculas(frase){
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
    return "Palabras con mayúscula inicial: " + contador;
}

function ContarMinusculas(frase){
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
    return "Palabras con minúscula inicial: " + contador;
}

function ContarParrafos(frase){
    let contador=1;
    for(let i=0;i<frase.length;i++){
        if(frase[i]==="\n"){
            contador++;
        }
    }
    return "Número de párrafos: " + contador;
}

function InvertirTexto(frase){
    let textoInvertido="";
    for(let i=frase.length -1;i>=0;i--){
        textoInvertido = textoInvertido + frase[i];
    }
    return "Texto invertido: " + textoInvertido;
}

function ContarCaracteres(frase){
    let contador=0;
    for(let i=0;i<frase.length;i++){
        contador++;
    }
    return "Total de caracteres: " + contador;
}

function BuscarPalabra(frase, palabraBuscar){
    if(frase.includes(palabraBuscar)){
        return "La palabra '" + palabraBuscar + "' sí se encuentra en el texto.";
    } else {
        return "La palabra '" + palabraBuscar + "' no se encuentra en el texto.";
    }
}

function ContarCaracterTexto(frase, caracterBuscar){
    let contador=0;
    for(let i=0;i<frase.length;i++){
        if(frase[i]===caracterBuscar){
            contador++;
        }
    }
    return "El carácter '" + caracterBuscar + "' aparece " + contador + " veces.";
}

function ContarCaracteresPares(frase){
    let contador=0;
    for(let i=0;i<frase.length;i++){
        if(i % 2 === 0){
            contador++;
        }
    }
    return "Caracteres en posiciones pares: " + contador;
}

function ContarCaracteresImpares(frase){
    let contador=0;
    for(let i=0;i<frase.length;i++){
        if(i % 2 !== 0){
            contador++;
        }
    }
    return "Caracteres en posiciones impares: " + contador;
}

function AñadirTextoInicioFinal(frase, fragmento){
    let Inicio= fragmento + " " + frase;
    let Final= frase + " " + fragmento;
    return "Al inicio: " + Inicio + "<br>Al final: " + Final;
}