import home from "../views/home.js";
import features from "../views/features.js";
import { render_dashboard } from "../views/dashboard.js";

export function navigate(route) {
    const app = document.getElementById("app");

    if (route === "home") {
        app.innerHTML = home();
    }

    if (route === "features") {
        features().then(html => {
            app.innerHTML = html;
        });
    }

    if (route === "dashboard") {
        render_dashboard();
    }
}