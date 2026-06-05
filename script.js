const image = document.getElementById("doflamingo");
const message = document.getElementById("message");
const laugh = document.getElementById("laugh");
const cursorGlow = document.getElementById("cursorGlow");

const messages = [
    "Welcome.🥹",
    "You've opened the website.",
    "That was your first mistake.",
    "Fufufufufufu...",
    "or whatever the fuck he says.",
    "Also, SMD🖕🏾",
    "Thank yewwww!",
];

window.addEventListener("load", () => {

    createFeathers(150);

    setTimeout(() => {
        image.classList.add("show");
    }, 500);

    setTimeout(() => {
        document.body.classList.add("shake");
        startTyping();
    }, 2200);
});

document.addEventListener("click", () => {
    laugh.play();
}, { once:true });

function startTyping(){

    let msgIndex = 0;

    function nextMessage(){

        if(msgIndex >= messages.length) return;

        typeText(messages[msgIndex], () => {

            msgIndex++;

            setTimeout(nextMessage, 1200);
        });
    }

    nextMessage();
}

function typeText(text, callback){

    message.textContent = "";

    let i = 0;

    const interval = setInterval(() => {

        message.textContent += text[i];

        i++;

        if(i >= text.length){

            clearInterval(interval);

            callback();
        }

    }, 50);
}

function createFeathers(count){

    for(let i = 0; i < count; i++){

        const feather = document.createElement("img");

        feather.src = "feather.png";
        feather.classList.add("feather");

        const size = Math.random() * 120 + 30;

        feather.style.width = size + "px";

        feather.style.left =
            Math.random() * 100 + "vw";

        feather.style.top =
            Math.random() * 100 + "vh";

        feather.style.animationDuration =
            (Math.random() * 15 + 15) + "s";

        feather.style.animationDelay =
            (-Math.random() * 20) + "s";

        feather.style.setProperty(
            "--drift-x",
            (Math.random() * 600 - 300) + "px"
        );

        feather.style.setProperty(
            "--drift-y",
            (Math.random() * 400 - 200) + "px"
        );

        feather.style.opacity =
            Math.random() * 0.7 + 0.2;

        document.body.appendChild(feather);
    }
}

document.addEventListener("mousemove", e => {

    cursorGlow.style.left =
        e.clientX - 20 + "px";

    cursorGlow.style.top =
        e.clientY - 20 + "px";
});