
const myName = "Philip";
const myRole = "elev";
const welcomeMessage = `Welcome Im ${myName} a ${myRole}`;
document.getElementById("welcome-message").textContent = welcomeMessage;

const aboutMe = {
  name: "Philip",
  age: 18,
  skills: ["HTML", "CSS", "JavaScript"],
  location: "Stockholm"
};

function displayAboutMe() {
  const aboutSection = document.getElementById("about-me");
  aboutSection.innerHTML = "";

  for (let key in aboutMe) {
    const p = document.createElement("p");

    if (Array.isArray(aboutMe[key])) {
      p.textContent = `${key}: ${aboutMe[key]}`;
    } else {
      p.textContent = `${key}: ${aboutMe[key]}`;
    }

    aboutSection.appendChild(p);
  }
}
displayAboutMe();

function handleSubmit(event) {
  event.preventDefault();

  const nameInput = document.getElementById("contact-name").value;
  const message = `Thank you ${nameInput}, get back to you soon`;

  document.getElementById("form-message").textContent = message;
}
