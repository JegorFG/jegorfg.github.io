
// Actualizar el año del pie de página.

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// Formulario de contacto.

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const button = document.getElementById("submit-button");

if (form && status && button) {

    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        button.disabled = true;
        button.textContent = "Enviando...";

        status.textContent = "";
        status.className = "";

        try {

            const response = await fetch(form.action, {

                method: "POST",

                body: new FormData(form),

                headers: {
                    "Accept": "application/json"
                }

            });

            if (response.ok) {

                status.textContent =
                    "Mensaje enviado correctamente. Gracias por contactarme.";

                status.className = "success";

                form.reset();

            } else {

                status.textContent =
                    "No fue posible enviar el mensaje. Inténtalo nuevamente.";

                status.className = "error";

            }

        } catch (error) {

            status.textContent =
                "Error de conexión. Verifica tu acceso a Internet.";

            status.className = "error";

        } finally {

            button.disabled = false;

            button.textContent = "Enviar mensaje";

        }

    });

}

console.log("Portfolio.Web iniciado correctamente");
