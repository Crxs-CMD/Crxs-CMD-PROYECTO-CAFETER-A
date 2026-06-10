import { render_navbar } from "../components/navbar.js";
import { navigate } from "./router.js";

window.addEventListener("DOMContentLoaded", () => {
    render_navbar();
    navigate("home");

    //  actualizar contador al cargar
    update_cart_count();

    //  animaciones
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    });

    setTimeout(() => {
        document.querySelectorAll("section, .card").forEach(el => {
            el.classList.add("fade-in");
            observer.observe(el);
        });
    }, 500);

    //  parallax 
    window.addEventListener("scroll", () => {
        const hero = document.querySelector(".home-premium");
        if (hero) {
            let offset = window.scrollY;
            hero.style.backgroundPositionY = offset * 0.5 + "px";
        }
    });
});

// EL HPTA CARRITO

// agregar producto
window.add_to_cart = async (index) => {
    const res = await fetch("./data.json");
    const data = await res.json();

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.push(data[index]);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert("producto agregado 🛒");

    window.update_cart_count();
};

// actualizar contador
function update_cart_count() {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    const contador = document.getElementById("cart-count");
    if (contador) {
        contador.innerText = carrito.length;
    }
}


window.update_cart_count = update_cart_count;

// eliminar producto
window.remove_item = (index) => {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.splice(index, 1);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    window.update_cart_count();

    // sin recargar página
    navigate("dashboard");
};

// CUBICULO CONTACTO

window.handle_contact = (e) => {
    e.preventDefault();
    alert("mensaje enviado (simulación)");
};

// DATALLES DE CAFÉ MODAL

window.show_modal = (cafe) => {
    if (!cafe) return;

    document.getElementById("modal").style.display = "flex";
    document.getElementById("modal-title").innerText = cafe.nombre;
    document.getElementById("modal-desc").innerText = cafe.descripcion;
    document.getElementById("modal-img").src = cafe.imagen;
};

window.close_modal = () => {
    document.getElementById("modal").style.display = "none";
};

// scroll

window.scroll_to_contact = () => {
    document.getElementById("contacto").scrollIntoView({
        behavior: "smooth"
    });
};

// hpta animación del carrito NO TOCAR QUE SE ME DAÑA

window.open_dashboard_focus = () => {
    const cart = document.querySelector(".cart-floating");
    const overlay = document.getElementById("overlay");

    overlay.classList.add("active");
    cart.classList.add("cart-focus");

    setTimeout(() => {
        go_dashboard();

        setTimeout(() => {
            const app = document.getElementById("app");
            app.classList.add("dashboard-enter");
        }, 50);

        cart.classList.remove("cart-focus");
        overlay.classList.remove("active");

    }, 600);
};

// =========================
//  NAVEGACIÓN GLOBAL
// =========================

window.go_dashboard = () => {
    navigate("dashboard");
};