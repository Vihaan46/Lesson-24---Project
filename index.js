var day;
switch (new Date().getDay()) {
    case 0:
        day = "Sunday";
        break;
    case 1:
        day = "Monday";
        break;
    case 2:
        day = "Tuesday";
        break;
    case 3:
        day = "Wednesday";
        break;
    case 4:
        day = "Thursday";
        break;
    case 5:
        day = "Friday";
        break;
    case 6:
        day = "Saturday";
        break;
}
document.getElementById("day").innerHTML = "Today is " + day;

// This code gets the current day of the week using the JavaScript Date object and displays it in an HTML element with the id "day". The switch statement checks the value returned by getDay() (which returns a number from 0 to 6, representing Sunday to Saturday) and assigns the corresponding day name to the variable "day". Finally, it updates the innerHTML of the element with id "day" to show the current day.

function randomizer(){
    var randno = Math.floor(Math.random() * 10);
    document.getElementById("random").innerHTML="Random number is: " + randno;
}

var i = 0;
text=""
for (i=1; i<10; i++){
    text+=i + "<br>"
    document.getElementById("result").innerHTML = text;
}