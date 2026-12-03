let round = document.querySelector(".round");
let roundText = document.querySelector(".round span");

let progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !round.classList.contains("done")) {
            round.classList.add("done");

            let target = 75;
            let count = 0;

            let timer = setInterval(() => {
                count++;

                roundText.innerText = count + "%";

                if (count >= target) {
                    clearInterval(timer);
                }
            }, 20);
        }
    });
}, { threshold: 0.5 });

if (round) progressObserver.observe(round);


let numbers = document.querySelectorAll(".numbers h2");

let observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains("done")) {
            entry.target.classList.add("done");

            let text = entry.target.innerText;
            let target = parseFloat(text.replace(/[^0-9.]/g, ""));
            let suffix = text.replace(/[0-9.]/g, "");
            let current = 0;
            let speed = target / 100;

            let counter = setInterval(() => {
                current += speed;

                if (current >= target) {
                    current = target;
                    clearInterval(counter);
                }

                entry.target.innerText = Math.floor(current) + suffix;
            }, 20);
        }
    });
}, { threshold: 0.5 });

numbers.forEach(number => observer.observe(number));

const sing = document.getElementById("sing-in");
const login = document.getElementById("login");

sing.addEventListener("click", () => {
    login.style.display = "flex";
    const aa = document.getElementById("aa");
    if (aa.addEventListener("click", () => {
        login.style.display = "none";
    }));
});
