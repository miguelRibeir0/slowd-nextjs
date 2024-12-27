"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import { getSpecificProduct } from "@/lib/requests";
import { Product } from "@/lib/definitions";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { useEffect, useState } from "react";

export function ItemCard() {
	const params = useParams();
	const [name, id] = (params.item_name as string).split("-");
	const [product, setProduct] = useState<Product | null>(null);

	useEffect(() => {
		async function fetchProduct() {
			try {
				const data = await getSpecificProduct(Number(id));
				setProduct(data[0]);
			} catch (error) {
				console.error(error);
			}
		}
		fetchProduct();
		console.log(product);
	}, []);

	return (
		<div className="flex gap-x-20">
			<div>
				<Image
					src={"/image-0.webp"}
					width={400}
					height={400}
					alt="product image"
				/>
			</div>

			<div className="w-96">
				<h1 className="text-4xl capitalize">{name.replace(/_/g, " ")}</h1>
				<p>{product?.price}</p>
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
									Yes. It adheres to the WAI-ARIA design pattern.
								</AccordionContent>
							</AccordionItem>
						</Accordion>
						<Accordion type="single" collapsible>
							<AccordionItem value="item-1">
								<AccordionTrigger>Shipping info</AccordionTrigger>
								<AccordionContent>
									Yes. It adheres to the WAI-ARIA design pattern.
								</AccordionContent>
							</AccordionItem>
						</Accordion>
					</div>
				</div>
			</div>
		</div>
	);
}
