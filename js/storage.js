export function save_data(data) {
    localStorage.setItem("cafes", JSON.stringify(data));
}

export function load_data() {
    return JSON.parse(localStorage.getItem("cafes")) || [];
}