// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// CONTACT FORM

const contactForm = document.querySelector(".message-box form");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const formData = new FormData(contactForm);

    const name = formData.get("Name");
    const email = formData.get("Email");
    const subject = formData.get("Subject");
    const message = formData.get("Message");

    const mailBody =
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage: " + message;

    const mailLink =
        "mailto:gmonisha5703@gmail.com" +
        "?subject=" + encodeURIComponent(subject || "Portfolio Contact") +
        "&body=" + encodeURIComponent(mailBody);

    window.location.href = mailLink;

});
