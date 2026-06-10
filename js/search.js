export function linear_search(data, text) {
    return data.filter(item =>
        item.nombre.toLowerCase().includes(text.toLowerCase())
    );
}