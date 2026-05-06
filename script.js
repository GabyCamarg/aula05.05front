let lista_nomes = ["Gabys", "Sofi", "Yas", "Yasmina", "Lessi"];

function renderizar(lista = lista_nomes) {
    const lista_pagina = document.getElementById("lista");
    lista_pagina.innerHTML = "";

    for (let item of lista) {
        let li = document.createElement("li");
        li.innerText = item;
        lista_pagina.appendChild(li);
    }
}

document.addEventListener("DOMContentLoaded", function () {

    renderizar();

    const botao = document.getElementById("botaoAdicionar");
    const input = document.getElementById("campoTexto");

    const addInicio = document.getElementById("addInicio");
    const removerUltimo = document.getElementById("removerUltimo");
    const removerPrimeiro = document.getElementById("removerPrimeiro");

    const contar = document.getElementById("contar");
    const maiusculo = document.getElementById("maiusculo");
    const filtrar = document.getElementById("filtrar");

    botao.addEventListener("click", function () {
        let texto = input.value;

        if (texto != "") {
            lista_nomes.push(texto);
            input.value = "";
            renderizar();
        }
    });

    addInicio.addEventListener("click", function () {
        let texto = input.value;

        if (texto != "") {
            lista_nomes.unshift(texto);
            input.value = "";
            renderizar();
        }
    });

    removerUltimo.addEventListener("click", function () {
        lista_nomes.pop();
        renderizar();
    });

    removerPrimeiro.addEventListener("click", function () {
        lista_nomes.shift();
        renderizar();
    });

    contar.addEventListener("click", function () {
        let contador = 0;

        for (let nome of lista_nomes) {
            if (nome.length > 5) {
                contador++;
            }
        }

        alert("Quantidade: " + contador);
    });

    maiusculo.addEventListener("click", function () {
        let nova = [];

        lista_nomes.forEach(function (nome) {
            nova.push(nome.toUpperCase());
        });

        renderizar(nova);
    });

    filtrar.addEventListener("click", function () {
        let nova = lista_nomes.filter(function (nome) {
            return nome.length > 5;
        });

        renderizar(nova);
    });

});