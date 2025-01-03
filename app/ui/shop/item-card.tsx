"use client";

import { useState } from "react";
import Image from "next/image";
import { Product } from "@/lib/definitions";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";

export function ItemCard({ requestedItem }: { requestedItem: Product }) {
	const [quantity, setQuantity] = useState(1);

	function addToCart(quantity: number) {
		const existingCart = localStorage.getItem("cart");
		const cart = existingCart ? JSON.parse(existingCart) : [];

		const duplicate = cart.find(
			(item: Product) => item.id === requestedItem.id,
		);

		if (!duplicate) {
			cart.push({
				...requestedItem,
				quantity: quantity,
			});

			localStorage.setItem("cart", JSON.stringify(cart));
		}
	}

	return (
		<div className="flex flex-col w-full gap-x-20 lg:flex-row mb-16 lg:mb-32 justify-center">
			<div className="h-[520px] lg:h-[650px] p-10 lg:p-0 overflow-y-scroll flex flex-col gap-y-5">
				<Image
					src={requestedItem.image_url}
					width={400}
					height={400}
					alt="product image"
				/>
				<Image
					src={requestedItem.image_url_hover}
					width={400}
					height={400}
					alt="product image"
				/>
			</div>

			<div className="w-full lg:w-96 p-10 lg:p-0">
				<h1 className="text-4xl font-bold italic mb-2 capitalize">
					{requestedItem.name}
				</h1>
				<p className="text-lg">
					{requestedItem.sale ? (
						<span className="line-through mr-2 text-red-700">
							{requestedItem.sale ? requestedItem.previous_price : ""} €
						</span>
					) : (
						""
					)}
					{requestedItem.price} €
				</p>
				<div className="mt-10 flex flex-col gap-y-5">
					<p>
						Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea ipsum
						mollitia asperiores iusto accusamus ipsa aut laborum reiciendis
						tempore illo quia magnam placeat rem, sequi incidunt sint totam in
						maiores.
					</p>
					<div>
						<Accordion type="single" collapsible>
							<AccordionItem value="item-1">
								<AccordionTrigger>Sizing info</AccordionTrigger>
								<AccordionContent>
									[Sizing graphic would display here]
								</AccordionContent>
							</AccordionItem>
						</Accordion>
						<Accordion type="single" collapsible>
							<AccordionItem value="item-1">
								<AccordionTrigger>Shipping info</AccordionTrigger>
								<AccordionContent>
									[Shipping info would display here]
								</AccordionContent>
							</AccordionItem>
						</Accordion>
					</div>
					<div className="flex flex-col lg:flex-row gap-x-10 lg:items-center lg:mt-10">
						<div className="flex items-start gap-x-2">
							<p>Quantity: </p>
							<input
								type="number"
								min={1}
								max={10}
								value={quantity}
								onChange={(e) => setQuantity(Number(e.target.value))}
								className="h-fit w-10 border-black border-b-[1px] text-center"
							/>
						</div>
						<button
							className="bg-black text-white py-2 px-4 rounded-md w-full hover:bg-gray-800 mt-10 lg:mt-0"
							type="button"
							onClick={() => addToCart(quantity)}
						>
							Add to cart
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
