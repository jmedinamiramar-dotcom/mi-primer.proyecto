function calcular(){
let num1=parseFloat(document.getElementById('num1').value);
let num2=parseFloat(document.getElementById('num2').value);

document.getElementById('suma').innerHTML='Suma: '+(num1+num2);
document.getElementById('resta').innerHTML='Resta: '+(num1-num2);
document.getElementById('multiplicacion').innerHTML='Multiplicación: '+(num1*num2);
document.getElementById('division').innerHTML='División: '+(num1/num2);

document.getElementById('mayor').innerHTML='¿Número 1 es mayor que Número 2?: '+(num1>num2);
document.getElementById('igual').innerHTML='¿Son iguales?: '+(num1==num2);
}
