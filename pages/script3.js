var num1 = +prompt("Введите 1-число: например 3")
var num2 = +prompt("Введите 2-число: например 2")
var num3 = +prompt("Введите 3-число: например 1")

if(num2 < num1 && num1 < num3){          //num2 < num1 < num3
    alert("Это " + num1)
} else if (num1 < num2  && num2 < num3){ //num1 < num2 < num3
    alert("Это " + num2)
}else if(num1 < num3 && num3 < num2) { //num1 < num3 < num2
    alert("Это " + num3)
}else if(num3 < num1 && num1 < num2){ //num2 > num1 > num3
    alert("Это " + num1)
}else if(num3 < num2 && num2 < num1){ //num1 > num2 > num3
    alert("Это " + num2)
}else if(num2 < num3 && num3 < num1){ //num1 > num3 > num2
    alert("Это " + num3)
}else if(num1 == num2 || num1 == num3 || num2 == num3){
    alert("Нужно ввести разные числа..!")
}else {
    alert("ЧТо-то пошло не так..")
}