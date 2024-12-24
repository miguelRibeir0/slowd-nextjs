import { Filter } from "lucide-react";
import { ProductCard } from "@/app/ui/shop/shop-items";
import { getProducts } from "@/lib/requests";
import { Product } from "@/lib/definitions";

export default async function Shop() {
	const product = await getProducts();

	return (
		<div className="min-h-screen">
			<section className="lg:mt-20 mt-10 w-full flex items-center justify-between border-[1px] border-black p-5 py-8">
				<h3 className="font-bold italic text-lg">All</h3>
				<p>12 products</p>
				<span className="flex items-center gap-x-2 cursor-pointer">
					<p>Filter</p>
					<Filter size={15} />
				</span>
			</section>
			<section>
				<div className="grid grid-cols-1 lg:grid-cols-2  xl:grid-cols-4 mb-20">
					{product.map((product: Product) => (
						<ProductCard key={product.id} product={product} />
					))}
				</div>
			</section>
		</div>
	);
}
