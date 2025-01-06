import { Product, CartItem } from "@/lib/definitions";
import Image from "next/image";
import { useState, useEffect } from "react";

interface BagItemProps {
	item: CartItem[];
}

export function BagItem({ item }: BagItemProps) {
	const [cartItems, setCartItems] = useState<CartItem[]>(item);

	const removeItem = (id: string) => {
		const existingCart = localStorage.getItem("cart");
		if (!existingCart) return;

		const cart = JSON.parse(existingCart);
		const updatedCart = cart.filter((item: Product) => item.id !== id);

		localStorage.setItem("cart", JSON.stringify(updatedCart));
		setCartItems(updatedCart);
	};

	return (
		<div className="flex flex-col w-full gap-y-7 max-h-[420px] overflow-y-auto px-3">
			{cartItems.map((cartItem) => (
				<div key={cartItem.id} className="flex w-full">
					<div className="flex items-center gap-x-5 w-full">
						<Image
							width={120}
							height={100}
							src={cartItem.image_url}
							alt={cartItem.name}
							className="w-[45%] lg:w-[50%] h-full object-cover "
						/>
						<div className="flex flex-col min-h-32 lg:min-h-40 w-full justify-between">
							<div className="flex flex-col gap-y-1">
								<div className="flex justify-between">
									<h3 className="text-sm lg:text-base font-bold italic w-[90%]">
										{cartItem.name}
									</h3>
									<p
										className="text-red-500 cursor-pointer pl-2 text-sm lg:text-base"
										onClick={() => removeItem(cartItem.id)}
									>
										X
									</p>
								</div>
								<p className="text-black/70 text-sm lg:text-base">
									Size: {cartItem.size}
								</p>
								<p className="text-sm lg:text-base">${cartItem.price}</p>
							</div>
							<p className="text-sm lg:text-base">
								Quantity: {cartItem.quantity}
							</p>
						</div>
					</div>
				</div>
			))}
		</div>
	);
}
