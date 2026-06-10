import { get_data } from "../js/data_service.js";

export default async function () {
    const data = await get_data();

    return `
        <section>
            <h2>nuestros cafés</h2>

            <div class="features-grid">
                ${data.map((cafe, index) => `
                    <div class="feature-card">
                        <img src="${cafe.imagen}" width="100%">
                        <h3>${cafe.nombre}</h3>
                        <p>$${cafe.precio}</p>

                        <div class="feature-buttons">
                            <button onclick="add_to_cart(${index})">
                                agregar al carrito
                            </button>

                            <button onclick="go_dashboard()">
                                ver más
                            </button>
                        </div>
                    </div>
                `).join("")}
            </div>
        </section>
    `;
}