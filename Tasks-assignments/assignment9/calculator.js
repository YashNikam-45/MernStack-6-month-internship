function addition(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let sum = num1 + num2;
    document.getElementById("result").textContent = "Result : " + sum;
}
function substraction(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let sub = num1 - num2;
    document.getElementById("result").textContent = "Result : " + sub;
}
function division(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    if(num2 === 0){
        document.getElementById("result").textContent = "Result : The Denominator is Zero plzz change it.";
    }else{
        let div = num1 / num2;
        document.getElementById("result").textContent = "Result : " + div;
    }
}
function multiplication(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let multi = num1 * num2;
    document.getElementById("result").textContent = "Result : " + multi;
}