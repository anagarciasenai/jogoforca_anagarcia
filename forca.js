//Declaração de variáveis



let palavras = [
    "MARIA", "CARLOS", "LONDRINA", "CURITIBA", "VOTUPORANGA",
    "JAVASCRIPT", "PYTHON", "HTML", "BRASIL", "TECLADO",
    "COMPUTADOR", "PROGRAMACAO", "FLORIANOPOLIS", "JULIANA", "NAVEGADOR"
];

let palavraSecreta = "";
let tentativasRestantes = 6;
let palavraOculta = [];
let letrasUsadas = [];



let palavra = document.querySelector("#palavra");
let telaTentativas = document.querySelector("#tentativas");
let telaDescartados = document.querySelector("#descartados");
let CampoLetra = document.querySelector("#campo-letra");
let btnTestar = document.querySelector("#btn-testar");
let btnReiniciar = document.querySelector("#btn-reiniciar");
let statusMensagem = document.querySelector("#status");
let partes = document.querySelectorAll(".parte");



btnTestar.addEventListener("click", testarLetra);
btnReiniciar.addEventListener("click", iniciarJogo);


CampoLetra.addEventListener("keydown", function(evento){
    if (evento.key == "Enter"){
        testarLetra();
    }
});


function iniciarJogo(){
    let indice = Math.floor(Math.random() * palavras.length);
    palavraSecreta = palavras[indice];

    
    tentativasRestantes = 6;
    palavraOculta = [];
    letrasUsadas = [];

    for (let i = 0; i < palavraSecreta.length; i++){
        palavraOculta.push("_");
    }

    
    palavra.innerHTML = palavraOculta.join(" ");
    telaTentativas.innerHTML = tentativasRestantes;
    telaDescartados.innerHTML = "";
    statusMensagem.innerHTML = "";

    
    for (let i = 0; i < partes.length; i++){
        partes[i].style.display = "none";
    }

    CampoLetra.disabled = false;
    btnTestar.disabled = false;
    CampoLetra.value = "";
    CampoLetra.focus();
}


function testarLetra(){
    let letra = CampoLetra.value.toUpperCase();
    CampoLetra.value = "";
    CampoLetra.focus();


    if (letra == ""){
        return; 
    }

    if (letra < "A" || letra > "Z"){
        statusMensagem.innerHTML = `<p style="color: orange;">Digite apenas uma letra.</p>`;
        return;
    }

    if (letrasUsadas.includes(letra)){
        statusMensagem.innerHTML = `<p style="color: orange;">Você já tentou a letra ${letra}.</p>`;
        return;
    }

    letrasUsadas.push(letra);
    statusMensagem.innerHTML = "";

    let encontrou = false;


    
    for (let i = 0; i < palavraSecreta.length; i++){
        if (palavraSecreta[i] == letra){
            palavraOculta[i] = letra;
            encontrou = true;
        }
    }

    if (encontrou){
        palavra.innerHTML = palavraOculta.join(" ");
    } else {
        tentativasRestantes--;
        telaTentativas.innerHTML = tentativasRestantes;
        telaDescartados.innerHTML += `${letra} `;
        partes[5 - tentativasRestantes].style.display = "block";
    }


    
    if (tentativasRestantes == 0){
        statusMensagem.innerHTML = `<p style="color: red;"><strong>Perdedor!</strong> A palavra era ${palavraSecreta}.</p>`;
        btnTestar.disabled = true;
        CampoLetra.disabled = true;
    } else if (!palavraOculta.includes("_")){
        statusMensagem.innerHTML = `<p style="color: green;"><strong>Vencedor!</strong> Você descobriu a palavra.</p>`;
        btnTestar.disabled = true;
        CampoLetra.disabled = true;
    }


}

iniciarJogo();