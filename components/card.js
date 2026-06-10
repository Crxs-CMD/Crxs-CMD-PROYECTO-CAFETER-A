export function create_card(cafe, index) {
    return `
        <div class="card" data-index="${index}">
            <img src="${cafe.imagen}" width="100%">
            <h3>${cafe.nombre}</h3>
            <p>$${cafe.precio}</p>
        </div>
    `;
}