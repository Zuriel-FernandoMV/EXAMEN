const tablaHTML = document.getElementById("tabla");
var URL_BACKEND = "http://localhost:3000/task";
let listaProductos = [];


const ObtenerProducto = async () => {
    try {
        const respuesta = await fetch(URL_BACKEND);
        const datos = await respuesta.json();
        listaProductos = datos;
        tablaHTML.innerHTML = "";
        if (listaProductos.length === 0) {
            tablaHTML.innerHTML = `
                <tr>
                    <td colspan="3">
                        No hay productos
                    </td>
                </tr>
            `;
            return;
        }
        listaProductos.forEach((producto) => {
            tablaHTML.innerHTML += `
            <tr>
                <td>${producto.nombre}</td>
                <td>$${producto.precio}</td>
                <td>
                    <button onclick="eliminar('${producto._id}')">
                        Eliminar
                    </button>
                </td>
            </tr>
            `;
        });
    } catch (error) {
        console.error(error);
        alert("Error al obtener productos");
    }
};
ObtenerProducto();