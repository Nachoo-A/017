import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

// =========================
// SUPABASE
// =========================
const supabaseClient = createClient(
    "https://htfdnisdbpcubsllfyxa.supabase.co",
    "sb_publishable_DXDgp0rhvyYw_gF8mdcIVg_QW1dJ9Jo"
);

// =========================
// DOM
// =========================
const lista = document.getElementById("lista");
const alerta = document.getElementById("alerta");
const buscador = document.getElementById("buscador");

let productos = [];

// =========================
// INICIO
// =========================
document.addEventListener("DOMContentLoaded", () => {
    cargarProductos();
    if (buscador) buscador.oninput = render;
});

// =========================
// CARGAR
// =========================
async function cargarProductos() {

    const { data } = await supabaseClient
        .from("stock")
        .select("*")
        .order("id");

    productos = data || [];
    render();
}

// =========================
// RENDER
// =========================
function render() {

    const filtro = (buscador?.value || "").toLowerCase();

    lista.innerHTML = "";

    let bajos = [];

    productos
        .filter(p =>
            (p.nombre || "").toLowerCase().includes(filtro) ||
            (p.categoria || "").toLowerCase().includes(filtro)
        )
        .forEach(p => {

            if (p.cantidad <= 5) bajos.push(p.nombre);

            lista.innerHTML += `
            <div class="producto">
                <div>
                    <b>${p.nombre}</b><br>
                    ${p.categoria} - ${p.cantidad}
                </div>
            </div>
            `;
        });

    if (alerta) {
        alerta.innerHTML = bajos.length
            ? "⚠ Stock bajo: " + bajos.join(", ")
            : "";

        alerta.classList.toggle("oculto", bajos.length === 0);
    }
}

// =========================
// COPIAR LINK (ÚNICO BOTÓN)
// =========================
window.copiarLink = function () {

    const url = window.location.origin + window.location.pathname + "?view=readonly";

    navigator.clipboard.writeText(url);

    alert("✔ Link copiado");
};