const words = [
    "Java Developer",
    "Full Stack Developer",
    "Web Designer",
    "Cloud Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;

const typing = document.getElementById("typing");

function type() {

    if (charIndex < words[wordIndex].length) {

        typing.textContent += words[wordIndex].charAt(charIndex);

        charIndex++;

        setTimeout(type, 100);

    } else {

        setTimeout(erase, 1500);

    }

}

function erase() {

    if (charIndex > 0) {

        typing.textContent =
            words[wordIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(erase, 50);

    } else {

        wordIndex++;

        if (wordIndex >= words.length) {

            wordIndex = 0;

        }

        setTimeout(type, 500);

    }

}

type();

fetch("http://localhost:5000/projects")
    .then(response => response.json())
    .then(data => {

        const container =
            document.getElementById("project-container");

        data.forEach(project => {

            container.innerHTML += `

            <div class="project-card">

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <a href="${project.github_link}" target="_blank">
                    View Project
                </a>

            </div>

            `;

        });

    })
    .catch(error => {

        console.log(error);

    });

document
    .getElementById("contactForm")
    .addEventListener("submit", function (e) {

        e.preventDefault();

        const name =
            document.getElementById("name").value;

        const email =
            document.getElementById("email").value;

        const message =
            document.getElementById("message").value;

        fetch("http://localhost:5000/contact", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                message
            })

        })

            .then(response => response.json())

            .then(data => {

                alert("Message Sent Successfully!");

                document
                    .getElementById("contactForm")
                    .reset();

            })

            .catch(error => {

                console.log(error);

                alert("Failed to send message!");

            });

    });