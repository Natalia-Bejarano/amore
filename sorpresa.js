const envelope = document.getElementById("envelope");
const textElement = document.getElementById("typed-text");

const message = `Mi niña bonita…

No sé cómo explicarlo sin que suene pequeño,
pero desde que llegaste todo se siente más suave.

Me haces querer ser mejor,
me haces sentir en casa,
me haces creer en algo más grande.

Y si algún día dudas,
quiero que vuelvas aquí
y recuerdes que alguien te ama
de una forma tranquila, sincera y eterna.
Por siempre tuya; Natalia. ¡FELIZ DÍA DE 
SAN VALENTÍN(A)!`;

let index = 0;

envelope.addEventListener("click", () => {
    envelope.classList.add("open");
    typeWriter();
});

function typeWriter() {
    if (index < message.length) {
        textElement.innerHTML += message.charAt(index);
        index++;
        setTimeout(typeWriter, 35);
    }
}