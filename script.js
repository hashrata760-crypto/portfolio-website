const menuBtn = document.querySelector(".menu-btn");

menuBtn.addEventListener("click", () => {

});
const heroImage = document.querySelector(".hero-image img");

heroImage.animate(
    [
        {
            transform: "translateY(0px)"
        },
        {
            transform: "translateY(-15px)"
        },
        {
            transform: "translateY(0px)"
        }
    ],
    {
        duration: 3000,
        iterations: Infinity
    }
);
const typingText = document.getElementById("typing-text");

const roles = [
    "Aspiring Full Stack Java Developer",
    "Java Programmer",
    "Web Developer",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingText.textContent = currentRole.substring(0, charIndex++);

        if (charIndex > currentRole.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        typingText.textContent = currentRole.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {

                roleIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 35 : 70);
}

typeEffect();