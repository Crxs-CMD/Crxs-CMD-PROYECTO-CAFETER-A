export async function get_data() {
    const res = await fetch("../data.json");
    return await res.json();
}