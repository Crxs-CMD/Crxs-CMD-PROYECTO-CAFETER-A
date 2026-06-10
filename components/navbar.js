import { navigate } from "../js/router.js";

export function render_navbar() {
    const nav = document.getElementById("navbar");

    nav.innerHTML = `
        <nav class="navbar">
            
            <!--acá tengo el logo -->
            <div class="logo">
                <img src="logo.png" class="logo">
            </div>

            <!-- este es el menú -->
            <div class="menu">
                <button onclick="go_home()">Home</button>
                <button onclick="go_features()">Venta</button>
                <button onclick="go_dashboard()">Catálogo</button>
            </div>

            <!-- intento de login xd no me funciona -->
            <div>
                <button class="login-btn" onclick="fake_login()">acceder</button>
            </div>

        </nav>
    `;

    window.go_home = () => navigate("home");
    window.go_features = () => navigate("features");
    window.go_dashboard = () => navigate("dashboard");

    window.fake_login = () => {
        alert("simulación de login");
    };
}