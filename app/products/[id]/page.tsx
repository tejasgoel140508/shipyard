import { notFound } from "next/navigation";
import { products, getProduct } from "../../data/products";

export async function generateStaticParams() {
    return products.map((p) => ({ id: p.id}));
}

export default function ProductPage({ params }: { params: { id: string } }) {
    const product = getProduct(params.id);
    if (!product) notFound();

    return (
        <div>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <p>Price: ${product.price}</p>
        </div>
    );
}