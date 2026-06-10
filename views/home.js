export default function () {
    return `
        <section class="home-premium">

            <div class="hero-content">
                <h1>coffee premium</h1>
                <p>una experiencia exclusiva en cada taza</p>

                <div class="hero-buttons">
                    <button onclick="go_dashboard()">explorar</button>
                    <button class="secondary" onclick="scroll_to_contact()">contáctanos</button>
                </div>
            </div>

        </section>

        <!-- 📩 CONTACTO PREMIUM -->
<section id="contacto" class="contact-section-pro">

    <div class="contact-container">

        <h2>contáctanos</h2>
        <p class="contact-subtitle">
            déjanos tus datos y vive la experiencia premium
        </p>

        <form onsubmit="handle_contact(event)" class="contact-form-pro">

            <div class="input-group">
                <input type="text" required>
                <label>nombre completo</label>
            </div>

            <div class="input-group">
                <input type="email" required>
                <label>correo electrónico</label>
            </div>

            <div class="input-group">
                <textarea required></textarea>
                <label>¿en qué podemos ayudarte?</label>
            </div>

            <button type="submit" class="btn-gold">
                enviar mensaje
            </button>

        </form>

    </div>

</section>
    `;
}