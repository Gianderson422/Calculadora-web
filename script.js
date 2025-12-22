document.addEventListener("DOMContentLoaded", () => {
    const display = document.getElementById("display");
    const num = document.querySelectorAll('.num');
    const op = document.querySelectorAll('.op');
    const equals = document.getElementById('equals');
    const clear = document.getElementById("clear");
    const savedHistory = localStorage.getItem("calcHistory");
    const calcHistory = savedHistory ? JSON.parse(savedHistory) : [];
    const clearHistory = document.getElementById("clearHistory");
    const sessionHistory = JSON.parse(sessionStorage.getItem("sessionHistory")) || [];


    console.log("Histórico carregado:", calcHistory);


    display.innerText = "0";

    const lastResult = localStorage.getItem("lastResult");
    if(lastResult !== null) {
        display.innerText = lastResult;
        numBefore = lastResult;
    }

    const savedState = localStorage.getItem("calcState");

    if (savedState) {
        const state = JSON.parse(savedState);
        display.innerText = state.result;
        numBefore = state.numBefore
        operation = state.operation;
    }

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

        saveToSession(num1, operation, num2, resultado);
        saveToHistory(num1, operation, num2, resultado);

        efeitoBotao(equals);
        display.innerText = resultado;
        numBefore = resultado;

        localStorage.setItem(
            "calcState",
            JSON.stringify({
                numBefore: numBefore,
                operation: operation,
                result: resultado
            })
        );

        localStorage.setItem("lastResult", resultado);
    });

    clear.addEventListener('click', function () {
        display.innerText = "0";
        numBefore = 0;
        operation = "";
        efeitoBotao(clear);
    });

    function saveToHistory(num1, op, num2, result) {
        const entry = {
            num1: num1,
            operation: op,
            num2: num2,
            result: result
        };

        calcHistory.push(entry);
        localStorage.setItem("calcHistory", JSON.stringify(calcHistory));
        console.log("Historico salvo:", calcHistory);
    }


    document.addEventListener("keydown", function (event) {
        const tecla = event.key;

        if (tecla >= "0" && tecla <= "9") {
            num.forEach(function (botao) {
                if (botao.innerText === tecla) {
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

        if (tecla === "Escape") {
            clear.click();
        }
    });

    function clearCalcHistory() {
        localStorage.removeItem("calcHistory");
        calcHistory.length = 0;
        console.log("Historico Limpo");
    }

    clearHistory.addEventListener('click', function () {
        clearCalcHistory();
        efeitoBotao(clearHistory);
    });

    function saveToSession(num1, op, num2, result) {
    const entry = {
        num1,
        operation: op,
        num2,
        result
    };

    sessionHistory.push(entry);
    sessionStorage.setItem("sessionHistory", JSON.stringify(sessionHistory));
}



});

