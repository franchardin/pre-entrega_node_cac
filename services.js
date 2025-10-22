import { API } from "./api.js"

export const getAllProducts = async function() {
    try {
        const res = await fetch(`${API}/products`);
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        console.log(`Productos obtenidos: `, data);
    } catch (err) {
        console.error("Error: ", err);
    }
};

export const getProduct = async function(id) {
    try {
        const res = await fetch(`${API}/products/${id}`);
        if (!res.ok) {
            throw new Error(`Error HTTP! estado: ${res.status}`);
        }
        const data = await res.json();
        console.log(`Dato del producto con id ${id} obtenidos: `, data);
    } catch (err) {
        console.error("Error: ", err);
    }
};

export const createProduct = async function(title, price, category) {
    const product = { "title": title, "price": price, "category": category };
    try {
        const res = await fetch('https://fakestoreapi.com/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product)
        })
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        console.log("Respuesta al crear producto: ", data);
    } catch (err) {
        console.error("Error al crear producto: ", err);
    }
};

export const deleteProduct = async function(id) {
    try {
        const res = await fetch(`${API}/products/${id}`, {
            method: 'DELETE'
        });
        if (!res.ok) {
            throw new Error(`Error HTTP! estado: ${res.status}`);
        }
        const data = await res.json();
        console.log(`Producto con id ${id} borrado.`, data);
    } catch (err) {
        console.error("Error: ", err);
    }
};