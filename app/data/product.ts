export interface Product {
    id: string;
    name: string;
    price: number;
    description: string;
}

export const products: Product[] = [
    { id: '1', name: 'Laptop', price: 99999, description: 'High performance'},
    { id: '2', name: 'Mouse', price: 25, description: 'Wireless'},
    { id: '3', name: 'Keyboard', price: 100, description:'Lighting Keyboard'},
    { id: '4', name: 'Camera', price: 500, description: 'HD Quality'}
];

export const getProduct = (id: string) => products.find((p) => p.id === id);