import dotenv from 'dotenv';
dotenv.config({quiet: true});
import { getAllProducts, getProduct, createProduct, deleteProduct } from './services.js';

let [method, data, ...params] = process.argv.slice(2);

// console.log(method, data, params)
if (method && data) {
    if (method == 'GET' && data === 'products') {
            getAllProducts();
    } else if (method == 'GET' && data.startsWith('products/')) {
            const id = data.split('/')[1];
            if (!isNaN(id) || id > 0) {
                getProduct(id);
            } else {
                console.error("El id debe ser un número")
            }
    } else if (method == 'POST' && data == 'products') {
    const [ title, price, category ] = params
        if (title && price && category) {
            createProduct(params)
        } else {
            console.error("Se debe enviar titulo precio y categoría en ese orden para crear un producto")
        }
    } else if (method == 'DELETE') {
        if (data.startsWith('products/')) {
            const id = data.split('/')[1];
            if (!isNaN(id) || id > 0) {
                deleteProduct(id);
            } else {
                console.error("El id debe ser un número")
            }
        }
    } else {
        console.error("Comando erróneo!");
        console.log("Ejemplos de uso:\nnpm run start GET products \nnpm run start GET products/1");
    }
} else {
    console.error("Comando erróneo!");
    console.log("Ejemplos de uso:\nnpm run start GET products \nnpm run start GET products/1");
}