"use client";

import { useParams } from "next/navigation";
import Image from "next/image";

export default function ShopId() {
	const params = useParams();
	const [name, color, id] = (params.item_name as string).split("-");

	return (
		<div className="h-screen w-full flex mt-36 justify-center">
			<div className="flex gap-x-10">
				<div>
					<Image
						src={"/image-0.webp"}
						width={300}
						height={300}
						alt="product image"
					/>
				</div>
				<div>
					<h1 className="text-4xl capitalize">
						{name} {color}
					</h1>
					<p className="mt-2">This is the product page for product {id}</p>
				</div>
			</div>
		</div>
	);
}
