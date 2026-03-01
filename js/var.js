const productos = [
    { nombre: "Espresso", precio: 4000, desc: "Café concentrado y puro" },
    { nombre: "Americano", precio: 5500, desc: "Café con un toque de agua" },
    { nombre: "Cappuccino", precio: 7500, desc: "Espresso con espuma de leche" }
];

console.log("Café Cauca (Edición Roja): Catálogo cargado", productos);

function renderizar(lista) {
    const contenedor = document.getElementById("contenedor-tarjetas");
    contenedor.innerHTML = "";
    
    lista.forEach(p => {
        contenedor.innerHTML += `
            <div class="tarjeta">
                <h3>${p.nombre}</h3>
                <p>${p.desc}</p>
                <strong>$${p.precio}</strong>
                <br><br>
                <button>Pedir ahora</button>
            </div>`;
    });
    
    document.getElementById("kpi").innerText = `Resultados: ${lista.length}`;
}

document.getElementById("buscador").addEventListener("input", (e) => {
    const filtro = e.target.value.toLowerCase();
    const filtrados = productos.filter(p => p.nombre.toLowerCase().includes(filtro));
    renderizar(filtrados);
});

renderizar(productos);