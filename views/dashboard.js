import { get_data } from "../js/data_service.js";
import { create_card } from "../components/card.js";

export async function render_dashboard() {
    const app = document.getElementById("app");

    // =========================
    //  CARRITO
    // =========================
    function render_carrito() {
        const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

        if (carrito.length === 0) {
            return `<p>tu carrito está vacío</p>`;
        }

        let total = 0;

        return `
        <div class="carrito">
            <h3>🛒 carrito</h3>

            ${carrito.map((item, index) => {
            total += item.precio;

            return `
                    <div class="carrito-item">
                        <p>${item.nombre}</p>
                        <p>$${item.precio}</p>
                        <button onclick="remove_item(${index})">❌</button>
                    </div>
                `;
        }).join("")}

            <h4>total: $${total}</h4>
        </div>
        `;
    }

    // =========================
    // ESTRUCTURA
    // =========================
    app.innerHTML = `
        <div class="dashboard-enter">
            <h2>Dashboard</h2>

            ${render_carrito()}

            <div id="cards"></div>
        </div>
    `;

    const data = await get_data();
    const container = document.getElementById("cards");

    // =========================
    //  RENDER CARDS
    // =========================
    function render(list) {
        container.innerHTML = list
            .map((cafe, index) => create_card(cafe, index))
            .join("");

        document.querySelectorAll(".card").forEach(card => {
            card.addEventListener("click", (e) => {
                // ❌ evitar conflicto con botones
                if (e.target.tagName === "BUTTON") return;

                const index = card.getAttribute("data-index");
                const cafe = list[index];

                window.show_modal(cafe);
            });
        });
    }

    render(data);

    //  actualizar contador
    window.update_cart_count();
}