const eliminar = async (id) => {
    const URL = `${URL_BACKEND}/${id}`;
    try {
        const respuesta = await fetch(URL, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            }
        });
        const datos = await respuesta.json();
        if (respuesta.status === 200) {
            alert(datos.message);
            ObtenerProducto();
        }
    } catch (error) {
        console.error(error);
        alert("No se pudo eliminar");
    }
}