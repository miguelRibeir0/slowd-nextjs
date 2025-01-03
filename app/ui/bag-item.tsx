import { Product } from "@/lib/definitions";
import Image from "next/image";
import { useState } from "react";

interface CartItem extends Product {
	quantity: number;
}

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
		<div className="flex flex-col w-full gap-y-7">
			{cartItems.map((cartItem) => (
				<div key={cartItem.id} className="flex w-full">
					<div className="flex items-center gap-x-5 w-full">
						<Image
							width={120}
							height={100}
							src={cartItem.image_url}
							alt={cartItem.name}
						/>
						<div className="flex flex-col h-full w-full justify-between">
							<div>
								<div className="flex justify-between">
									<h3 className="font-bold italic w-[80%]">{cartItem.name}</h3>
									<p
										className="text-red-500 cursor-pointer pl-2"
										onClick={() => removeItem(cartItem.id)}
									>
										X
									</p>
								</div>
								<p>${cartItem.price}</p>
							</div>
							<p>Quantity: {cartItem.quantity}</p>
						</div>
					</div>
				</div>
			))}
		</div>
	);
}
