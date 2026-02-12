var second = 0;
var minute = 0;
var clicked = 0;
var timerInterval;
var chngVd = "001";

function ongoing() {
    if (clicked == 0) {
        timerInterval = setInterval(function () {
        second++;
        document.getElementById("seconds").innerHTML =  second.toString().padStart(2, '0');
        if (second == 60) {
            second = 0;
            minute++;
            document.getElementById("seconds").innerHTML =  second.toString().padStart(2, '0');
            document.getElementById("minutes").innerHTML =  minute.toString().padStart(2, '0');
        }
        
        }, 1000);

        clicked = 1;                
    } else {
        pause();
    }
}

function pause() {
    clearInterval(timerInterval);
    clicked = 0;
}

function reset() {
    clearInterval(timerInterval);
    second = 0;
    minute = 0;
    clicked = 0;
    document.getElementById("seconds").innerHTML =  '00';
    document.getElementById("minutes").innerHTML =  '00';
}

// function stop() {
//     debugger;
//     clearInterval();
//     document.getElementById("seconds").innerHTML =  second.toString().padStart(2, '0');
//     document.getElementById("minutes").innerHTML =  minute.toString().padStart(2, '0');
//     clicked = 0;
// }


function toggle() {
    //   debugger;
    var background = document.getElementById("myVideo");
    var btn = document.getElementById("toggleIcon");
    var altCSS = document.getElementById("altCSS");

    if (chngVd == "001") {
        background.src = "img/002.mp4";
        btn.src = "img/day.png";
        chngVd = "002"; 
        // altCSS.href = "styles001.css";

    } else {
        if (chngVd == "002") {
            background.src = "img/003.mp4";
            btn.src = "img/night.png";
            chngVd = "003"; 
            // altCSS.href = "styles.css";
        } else {
            if (chngVd == "003") {
                background.src = "img/001.mp4"; 
                btn.src = "img/rain.png";
                chngVd = "001"; 
                // altCSS.href = "styles001.css";
            }     
        }
    }
}