var time = prompt("Введите время: Например (10 или 22)")

switch (time) { //Первый вариант через группирование
    case "0":
    case "1":
    case "2":
    case "3":
    case "4":
    case "5":
    case "6":
        alert(time + " часа ночи")
        break;

    case "7":
    case "8":
    case "9":
    case "10":
        alert(time + " часов утра")
        break;

    case "11":
    case "12":
    case "13":
    case "14":
    case "15":
    case "16":
    case "17":
        alert(time + " часа дня")
        break;

    case "18":
    case "19":
    case "20":
    case "21":
    case "22":
    case "23":
        alert(time + " часов вечера")
        break;

    default:
        alert("Что-то пошло не так!")
        console.log("Пользователь точно ввёл что-то другое..");
        break;
}

// switch (true) { (Второй вариант через true +promt) --Vergil0x41
//     case (time === 0):
//         alert("Сейчас 12 часов ночи")
//         break;

//     case (time > 0 && time <= 6):
//         alert(time + " часа ночи")
//         break;

//     case (time >= 7 && time <= 10):
//         alert(time + " часов")
//         break;

//     case (time >= 11 && time <= 17):
//         alert(time + " часа дня")
//         break;

//     case (time >= 18 && time <= 23):
//         alert(time + " часов вечера")
//         break;

//     default:
//         alert("Что-то пошло не так!")
//         console.log("Пользователь точно ввёл не число..");
//         break;
// }
