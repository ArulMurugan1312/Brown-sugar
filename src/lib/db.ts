import fs from 'fs';
import path from 'path';

// Define types for our data
export interface Product {
    id: string;
    name: string;
    price: number;
    size: string;
    image: string;
    categoryId: string;
    description: string;
    rating: number;
    reviews: number;
}

export interface Category {
    id: string;
    name: string;
    image: string;
}

export interface Order {
    id: string;
    customer: string;
    items: string; // Simplified for demo
    total: number;
    status: 'Pending' | 'Processing' | 'Delivered' | 'Cancelled';
    date: string;
}

interface Data {
    categories: Category[];
    products: Product[];
    orders: Order[];
}

const dataFilePath = path.join(process.cwd(), 'src', 'lib', 'data.json');

export function getData(): Data {
    try {
        const jsonData = fs.readFileSync(dataFilePath, 'utf8');
        return JSON.parse(jsonData);
    } catch (error) {
        console.error("Error reading data file:", error);
        return { categories: [], products: [], orders: [] };
    }
}

function saveData(data: Data) {
    try {
        fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error("Error writing data file:", error);
    }
}

export function getProducts(): Product[] {
    const data = getData();
    return data.products;
}

export function getProductById(id: string): Product | undefined {
    const products = getProducts();
    return products.find((p) => p.id === id);
}

export function getCategories(): Category[] {
    const data = getData();
    return data.categories;
}

export function getOrders(): Order[] {
    const data = getData();
    return data.orders || [];
}

export function addOrder(order: Order) {
    const data = getData();
    if (!data.orders) {
        data.orders = [];
    }
    data.orders.push(order);
    saveData(data);
    return order;
}
