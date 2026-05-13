var URL_BACKEND = "http://localhost:3000/task";
const formularioHTML = document.getElementById("formularioNuevo");
const inputNombre = document.getElementById("InputNombre");
const inputPrecio = document.getElementById("InputPrecio");
async function manejarEntradaDeDatos(evt) {
    evt.preventDefault();
    const nombre = inputNombre.value;
    const precio = inputPrecio.value;
    try {
        const respuesta = await fetch(URL_BACKEND, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nombre,
                precio
            })
        });
        const datos = await respuesta.json();
        if (datos._id) {
            ObtenerProducto();
            inputNombre.value = "";
            inputPrecio.value = "";
        } else {
            alert("No se pudo agregar el producto");
        }
    } catch (error) {
        console.error(error);
        alert("Error al conectar con backend");
    }
}
formularioHTML.addEventListener("submit", manejarEntradaDeDatos);