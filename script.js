const titulo = document.querySelector('#titulo');
const botao = document.querySelector('#btn-mudar');
const caixa = document.querySelector('#caixa-magica');

let tamanho = 300;

// # --> id
// . --> classe

botao.addEventListener('click', () => {

    titulo.innerText = "DOM Manipulado com sucesso!";
    titulo.style.color = "purple";
    document.body.style.backgroundColor = "#f0f0f0";

});

window.addEventListener('keydown', (event) => {

    console.log("Você apertou a tecla " + event.key);

    // Mostra a última tecla pressionada
    caixa.innerText = event.key;

    // R = vermelho
    if(event.key === "r" || event.key === "R"){
        caixa.style.backgroundColor = "red";
    }

    // B = azul
    if(event.key === "b" || event.key === "B"){
        caixa.style.backgroundColor = "blue";
    }

    // G = verde
    if(event.key === "g" || event.key === "G"){
        caixa.style.backgroundColor = "green";
    }

    // Enter aumenta a caixa
    if(event.key === "Enter"){

        tamanho += 50;

        caixa.style.width = tamanho + "px";
        caixa.style.height = tamanho + "px";
    }

    // Shift diminui a caixa
    if(event.key === "Shift"){

        tamanho -= 50;

        // evita tamanho negativo
        if(tamanho < 100){
            tamanho = 100;
        }

        caixa.style.width = tamanho + "px";
        caixa.style.height = tamanho + "px";
    }

    // Backspace apaga o texto
    if(event.key === "Backspace"){
        caixa.innerText = "";
    }

});
