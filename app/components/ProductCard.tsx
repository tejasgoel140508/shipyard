import Link from 'next/link';
import { Product } from '../data/products';
import Image from 'next/image';

export default function ProductCard({ product }: { product: Product }) {
    return (
        <Link href={`/products/${product.id}`} className="border p-4 rounded">
            <h2>{product.name}</h2>
            <p>${product.price}</p>
        </Link>
    );
    <Image
            src={`/prodcuts/${product.image}`}
            alt={product.name}
            width={500}
            height={500}
        />
}

