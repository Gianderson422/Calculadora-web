document.addEventListener("DOMContentLoaded", () => {
    const display = document.getElementById("display");
    const num = document.querySelectorAll('.num');
    const op = document.querySelectorAll('.op');
    const equals = document.getElementById('equals');
    const clear = document.getElementById("clear");

    display.innerText = "0";

    function efeitoBotao(botao) {
        botao.classList.add("pressbuttons");

        setTimeout(function () {
            botao.classList.remove("pressbuttons");
        }, 100);
    }

    num.forEach(function (botao) {
        botao.addEventListener("click", function () {
            if (display.innerText === "0") {
                display.innerText = botao.innerText;
            } else {
                display.innerText += botao.innerText;
            }
            efeitoBotao(botao);
        });
    });

    var numBefore = 0;
    var operation = 0;

    op.forEach(function (botao) {
        botao.addEventListener('click', function () {
            numBefore = display.innerText;
            operation = botao.innerText;

            display.innerText = "0";
            efeitoBotao(botao);
        });
    });

    equals.addEventListener('click', function () {

        const num1 = Number(numBefore);
        const num2 = Number(display.innerText);
        let resultado;

        if (operation === '+') {
            resultado = num1 + num2;
        } else if (operation === '-') {
            resultado = num1 - num2;
        } else if (operation === '*') {
            resultado = num1 * num2;
        } else if (operation === "/") {
            if (num2 === 0) {
                display.innerText = "Não é possivel dividir por 0";
                numBefore = 0;
                operation = "";
                return;
            } else {
                resultado = num1 / num2;
            }
        }

        efeitoBotao(equals);
        display.innerText = resultado;
        numBefore = resultado;
    });

    clear.addEventListener('click', function () {
        display.innerText = "0";
        numBefore = 0;
        operation = "";
        efeitoBotao(clear);
    });

    document.addEventListener("keydown", function(event) {
        const tecla = event.key;

        if (tecla >= "0" && tecla <= "9") {
            num.forEach(function (botao) {
                if(botao.innerText === tecla) {
                    botao.click();
                }
            });
        }

        if (tecla === "+" || tecla === "-" || tecla === "*" || tecla === "/") {
            op.forEach(function (botao) {
                if (botao.innerText === tecla) {
                    botao.click();
                }
            });
        }

        if (tecla === "Enter") {
            equals.click();
        }
    });

    if (tecla === "Escape") {
        clear.click();
    }
});

