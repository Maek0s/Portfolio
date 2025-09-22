document.addEventListener("DOMContentLoaded", () => {

    /* Calculate years */

    const years = getYears()

    if (years < 19 || years > 70) {
        console.error("Error, edad sobrepasando lo esperado.")
    } else if (years > 24) {
        console.error("Posible error o todavía no he cambiado esto de aquí.")
        document.getElementById("years").textContent = getYears()
    } else {
        document.getElementById("years").textContent = getYears()
    }

    /* Scroll to sections */

    document.querySelectorAll('.scroll-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault()
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    /* Contact */

    const mailBtn = document.querySelector(".icon-circle.mail")
    const toast = document.getElementById("toast")
    const email = "marcoszaho@gmail.com"

    if (mailBtn && toast) {
        mailBtn.addEventListener("click", () => {
            navigator.clipboard.writeText(email).then(() => {
                toast.classList.add("show");
                setTimeout(() => {
                    toast.classList.remove("show");
                }, 2500);
            }).catch(error => {
                console.error("Error copiando el correo:", error);
            });
        });
    } else {
        console.error("No se encontró el botón de mail o el toast en el DOM");
    }
})

function getYears() {
    const actualDate = new Date()
    const birthDate = new Date('2005-12-01')

    const years = parseInt((actualDate - birthDate) / (1000*60*60*24*365))

    return years
}