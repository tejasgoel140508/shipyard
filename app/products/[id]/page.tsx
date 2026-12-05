import { notFound } from "next/navigation";
import { products, getProduct } from "../../data/products";
import dynamic from "next/dynamic";
import { title } from "process";

const Reviews = dynamic(() => import('./Reviews'), {
    loading: () => <p>Loading reviews...</p>,
    ssr: false,
});

export async function generateMetaData({ params }) {
    const product = await getProduct(params.id);
    return {
        title: product.name,
        description: product.description,
    };
}

export async function generateStaticParams() {
    return products.map((p) => ({ id: p.id}));
}

export default function ProductPage({ params }: { params: { id: string } }) {
    const product = await getProduct(params.id);
    if (!product) notFound();

    return (
        <div>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <p>Price: ${product.price}</p>
        </div>
    );
}