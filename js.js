var resultado = document.getElementById('resultado');

function agregar(valor){
    resultado.textContent += valor;
}

function limpiar(){
    resultado.textContent = "";
}

function calcular(){
    resultado.textContent = eval(resultado.textContent);
}

function raiz(){
    resultado.textContent = Math.sqrt(resultado.textContent);
}

function potencia(){
    resultado.textContent = Math.pow(resultado.textContent,2);
}

function porcentaje(){
    resultado.textContent = resultado.textContent / 100;
}

function init(){

document.getElementById("uno").onclick = function(){agregar("1");}
document.getElementById("dos").onclick = function(){agregar("2");}
document.getElementById("tres").onclick = function(){agregar("3");}
document.getElementById("cuatro").onclick = function(){agregar("4");}
document.getElementById("cinco").onclick = function(){agregar("5");}
document.getElementById("seis").onclick = function(){agregar("6");}
document.getElementById("siete").onclick = function(){agregar("7");}
document.getElementById("ocho").onclick = function(){agregar("8");}
document.getElementById("nueve").onclick = function(){agregar("9");}
document.getElementById("cero").onclick = function(){agregar("0");}

document.getElementById("suma").onclick = function(){agregar("+");}
document.getElementById("resta").onclick = function(){agregar("-");}
document.getElementById("multiplicacion").onclick = function(){agregar("*");}
document.getElementById("division").onclick = function(){agregar("/");}

document.getElementById("igual").onclick = function(){calcular();}
document.getElementById("reset").onclick = function(){limpiar();}

document.getElementById("raiz").onclick = function(){raiz();}
document.getElementById("potencia").onclick = function(){potencia();}
document.getElementById("porcentaje").onclick = function(){porcentaje();}

}