//comienza mi codigo de java para el diccionario

document.addEventListener("DOMContentLoaded", function() {
    const sendBtn = document.getElementById("sendBtn");
    const input = document.getElementById("messagesInput");
    const messages = document.getElementById("messages");

    //diccionario con propiedades css
    const propiedadesCSS = {
        color: "La propiedad 'color' cambia el color del texto.",
        margin: "La propiedad 'margin' agrega espacio/margen alrededor de un elemento.",
        padding: "La propiedad 'padding' agrega espacio dentro de un elemento.",
        background: "La propiedad 'background' permite establecer el fondo de un elemento, como color o imagen.",
        'font-size': "La propiedad 'font-size' define el tamaño del texto.",
        border: "La propiedad 'border' crea bordes alrededor de un elemento, puedes personalizar el grosor, estilo y color.",
        display: "La propiedad 'display' determina cómo se muestra un elemento (block, inline, flex, etc).",
        position: "La propiedad 'position' define cómo se posiciona un elemento (static, relative, absolute, fixed, sticky).",
        width: "La propiedad 'width' establece el ancho de un elemento.",
        height: "La propiedad 'height' establece la altura de un elemento.",
        'text-align': "La propiedad 'text-align' alinea el texto dentro de un elemento (left, center, right, justify).",
        flex: "La propiedad 'flex' se utiliza dentro de un contenedor flex para definir cómo un elemento crece o se encoge."
    };

    // Función para agregar el mensaje del usuario al chat
    function agregarMensaje(texto, clase){
        const msg = document.createElement("div");
        msg.classList.add("message", clase);
        msg.textContent = texto;
        messages.appendChild(msg);
        messages.scrollTop = messages.scrollHeight;
    }

    // función que analiza lo que escribio el usuario y genera una respuesta
    function analizarMensaje(texto) {
        const textoRecibido = texto.toLowerCase();

        for(const propiedad in propiedadesCSS) {
            if(textoRecibido.includes(propiedad)) {
                return propiedadesCSS[propiedad];
            }
        }

        return "La propiedad no se encuentra en el diccionario CSS.";
    }

    //funcion para enviar el mensaje
    function enviarMensaje() {
        const texto = input.value.trim();
        if(texto === "") return;
        agregarMensaje(texto, "user");
        input.value = "";
        input.focus();

        setTimeout(function() {
            const respuesta = analizarMensaje(texto);
            agregarMensaje(respuesta, "bot");
        }, 500);
    }

    //capturar eventos
    sendBtn.addEventListener("click", enviarMensaje);
    input.addEventListener("keypress", function(e){
        if(e.key === "Enter"){
            enviarMensaje();
        }
    });
});