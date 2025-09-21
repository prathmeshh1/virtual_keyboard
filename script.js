const body = document.body;
let str = "";

body.addEventListener("keydown", function (event) {
    const a = document.getElementById(event.key);
    if (a) {
        a.style.backgroundColor = 'black'; 
        a.style.color = 'gray'; // was 'white'
    }

    if (event.key == "Backspace") {
        str = str.slice(0, -1);
        document.getElementById('text-field').innerText = str;
        document.getElementById('text').innerText = "";
    } else if (
        event.key == "Capslock" ||
        event.key == "Enter" ||
        event.key == "Shift" ||
        event.key == "Control" ||
        event.key == "Meta" ||
        event.key == "Alt" ||
        event.key == "ArrowLeft" ||
        event.key == "ArrowRight" ||
        event.key == "space" ||
        event.key == "Tab"
    ) {
        document.getElementById("text-field").innerText = str;
    } else {
        str += event.key;
        document.getElementById("text-field").innerText = str;
        document.getElementById("text").innerText = event.key;
    }
});

body.addEventListener('keyup', function (event) {
    const a = document.getElementById(event.key);
    if (a) {
        a.style.backgroundColor = 'gray';
        a.style.color = 'black'; 
    }
});
