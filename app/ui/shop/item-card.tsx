"use client";

import Image from "next/image";
import { Product } from "@/lib/definitions";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";

export function ItemCard({ requestedItem }: { requestedItem: Product }) {
	return (
		<div className="flex gap-x-20 mb-32">
			<div className="h-[800px] overflow-y-scroll flex flex-col gap-y-5">
				<Image
					src={requestedItem.image_url}
					width={500}
					height={500}
					alt="product image"
				/>
				<Image
					src={requestedItem.image_url_hover}
					width={500}
					height={500}
					alt="product image"
				/>
			</div>

			<div className="w-96">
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
					<div className="flex gap-x-10 items-center mt-10">
						<div className="flex items-start gap-x-2">
							<p>Quantity: </p>
							<input
								type="number"
								min={1}
								max={10}
								defaultValue={1}
								className="h-fit w-10 border-black border-b-[1px] text-center"
							/>
						</div>
						<button
							className="bg-black text-white py-2 px-4 rounded-md w-full hover:bg-gray-800"
							type="button"
						>
							Add to cart
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
