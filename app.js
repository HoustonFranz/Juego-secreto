let numeroSecreto;
let intentos;
let ListaNumeroSorteado = [];
let numeroMaximo = 10;

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    if(numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`); //string template con operador ternario
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        //El usuario no acerto
        if(numeroDeUsuario>numeroSecreto){
            asignarTextoElemento('p', 'Numero secreto es menor');
        }else{
            asignarTextoElemento('p', 'Numero secreto es mayor');
        }
        intentos ++;
        Limpiarcaja();
    }
    return;
}
/*la variable 'numeroDeUsuario' captura el valor del input de id 'valorUsuario' 
mediante el método ''value*/

function Limpiarcaja(){
    /*let valorcaja=*/ document.querySelector('#valorUsuario').value='';
    //valorcaja.value='';
}

function asignarTextoElemento(elemento, texto){
    let elementoHTML= document.querySelector(elemento);
    elementoHTML.innerHTML= texto;
}

function generarNumeroSecreto() {
   let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
   
   console.log(numeroGenerado);
   console.log(ListaNumeroSorteado);
    //si ya sorteamos todos los números
    if(ListaNumeroSorteado.length == numeroMaximo){
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles');
    }else{
        //si el número generado está incluido en la lista se hace una condición si no otra
        if(ListaNumeroSorteado.includes(numeroGenerado)){//se hace uso de la recursividad
            return generarNumeroSecreto(); //se puede reutilizar la misma función
        }else{
            ListaNumeroSorteado.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesiniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto');
    //indicar mensaje de intervalo de números
    asignarTextoElemento('p', `indica un número del 1 al ${numeroMaximo}`);
    //limpiar caja
    Limpiarcaja();
    //generar el número aleatorio
    numeroSecreto = generarNumeroSecreto();
    //Inicializar el numero de intentos
    intentos = 1;
    //desabilitar el botón de nuevo juego otorgandole su atributo de desabilitado
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}

function reiniciarjuego(){ 
    condicionesiniciales();
}

condicionesiniciales();

/*Cuando se le asignan parámetros a una función se puede reutilizar
en diferentes casos bajo los parámetros establecidos.Esto reduce el código*/
