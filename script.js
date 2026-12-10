
const points = [
    "Absolutely",
    "Yes",
    "No",
    "Maybe",
    "Definitely",
    "Not Likely",
    "Almost Certainly",
    "Definitely Not",
    "Better Luck Next Time",
    "Ask Again Later",
    "You think I know?",
];

document.getElementById("response").innerHTML = "8";

function myFunction() {
    let question = document.getElementById("clear").value;

    if (!question.trim().endsWith("?")) {
        alert("You must ask a question. Questions end with question marks.");
        return;
    }

    points.sort(function(a, b) {
        return 0.5 - Math.random();
    });

    document.getElementById("response").innerHTML = points[0];
    document.getElementById("response").style.fontSize = "18px";

    setTimeout(timeup, 4000);

    function timeup() {
        document.getElementById("response").innerHTML = "8";
        document.getElementById("response").style.fontSize = "120px";
        document.getElementById("clear").value = "";
    }
}