"use client";

import * as React from "react";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const itemsDescriptions = [
	{
		title: "ILLUSIVE MADNESS",
		description: "Check out the new Illusive Madness collection",
	},
	{
		title: "ILLUSIVE MADNESS",
		description: "Check out the new Illusive Madness collection",
	},
	{
		title: "FACEMANIA",
		description: "Check out the new Facemania collection",
	},
	{
		title: "FACEMANIA",
		description: "Check out the new Facemania collection",
	},
];

export function Caroussel() {
	return (
		<div className="w-full h-full flex justify-center items-center">
			<Carousel
				className="w-full max-w-[15rem] lg:max-w-md"
				plugins={[
					Autoplay({
						delay: 4000,
					}),
				]}
			>
				<CarouselContent>
					{Array.from({ length: 4 }).map((_, index) => (
						<CarouselItem key={index}>
							<div className="p-1">
								<div className="h-96 flex items-center justify-center">
									<img
										src={`/carousel/item-${index}.png`}
										alt="carrousel item"
									/>
								</div>
							</div>
							<div className="mt-7 lg:mt-20 text-center">
								<h3 className="text-xl font-semibold mb-2">
									{itemsDescriptions[index].title}
								</h3>
								<p className="mb-4">{itemsDescriptions[index].description}</p>
								<a
									href="/shop"
									className="border border-b-1 border-x-0 border-t-0 border-black hover:border-b-2"
								>
									SHOP NOW
								</a>
							</div>
						</CarouselItem>
					))}
				</CarouselContent>
				<CarouselPrevious />
				<CarouselNext />
			</Carousel>
		</div>
	);
}
