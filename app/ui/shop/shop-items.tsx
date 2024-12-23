import Image from "next/image";
import { getProducts } from "@/lib/requests";

interface Product {
	id: string;
	name: string;
	price: number;
	image_url: string;
}

export async function ShopItems() {
	const products = await getProducts();

	return (
		<div className="grid grid-cols-1 lg:grid-cols-2  xl:grid-cols-4 mb-20">
			{products.map((product: Product) => (
				<div
					key={product.id}
					className="border-black border-1 [border-right-width:0.5px] [border-bottom-width:0.5px]"
				>
					<div className="h-96 w-full flex items-center justify-center cursor-pointer">
						<Image
							src={product.image_url}
							alt={product.name}
							width={500}
							height={500}
							className="object-cover w-full h-full"
						/>
					</div>
					<div className="w-full border-t-[1px] border-black">
						<div className="flex items-center justify-between p-5">
							<h3 className="font-bold italic uppercase text-sm">
								{product.name}
							</h3>
							<p>${product.price}</p>
						</div>
					</div>
				</div>
			))}
		</div>
	);
}
