"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ProductCardProps } from "@/lib/definitions";

export function ProductCard({ product }: ProductCardProps) {
	const [isHovered, setIsHovered] = useState(false);

	return (
		<div
			key={product.id}
			className="border-black border-1 [border-right-width:0.5px] [border-bottom-width:0.5px]"
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
		>
			<div>
				<Link
					href={`/shop/${product.name.toLowerCase().replace(/\s/g, "_")}-${
						product.id
					}`}
					className="h-96 w-full flex items-center justify-center cursor-pointer"
				>
					<Image
						src={`${isHovered ? product.image_url_hover : product.image_url}`}
						alt={product.name}
						width={500}
						height={500}
						className="object-cover w-full h-full"
					/>
				</Link>
			</div>
			<div className="w-full border-t-[1px] border-black">
				<div className="flex items-center justify-between p-5">
					<h3 className="font-bold italic uppercase text-sm">{product.name}</h3>
					<p className={`${product.previous_price ? "text-red-600" : ""}`}>
						<span className="line-through text-black opacity-30 mr-2">
							{product.previous_price ? `$${product.previous_price}` : ""}
						</span>
						${product.price}
					</p>
				</div>
			</div>
		</div>
	);
}
