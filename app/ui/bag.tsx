"use client";

import React from "react";
import { BagItem } from "./bag-item";
import { Product } from "@/lib/definitions";
import { useState, useEffect } from "react";

interface BagProps {
	isBagOpen: boolean;
}

interface CartItem extends Product {
	quantity: number;
}

export const Bag = React.forwardRef<HTMLDivElement, BagProps>(function Bag(
	{ isBagOpen },
	ref,
) {
	const [cartItems, setCartItems] = useState<CartItem[]>([]);
	const [total, setTotal] = useState(0);

	useEffect(() => {
		// only accessing localStorage after component mounts (cant access it in SSR)
		const cart = localStorage.getItem("cart");
		const items = cart ? JSON.parse(cart) : [];
		setCartItems(items);

		const newTotal = items.reduce((acc: number, item: CartItem) => {
			return acc + Number(item.price) * item.quantity;
		}, 0);
		setTotal(newTotal);
	}, []);

	return (
		<div
			ref={ref}
			className={`min-h-screen w-[250px] lg:w-[400px] bg-white fixed top-0 right-0 z-20 p-7 font-semibold transition-transform ease-in-out duration-300 ${
				isBagOpen ? "translate-x-0" : "translate-x-full"
			}`}
		>
			<h2 className="mt-20 text-xl font-bold italic">Your Items</h2>
			<div className="mt-10">
				<div className="w-full min-h-44 flex items-center justify-center border-t-[1px] border-b-[1px] border-black py-5">
					{cartItems.length > 0 ? (
						<BagItem item={cartItems} />
					) : (
						<p>Your bag is empty</p>
					)}
				</div>
			</div>
			<div className="mt-10 text-center font-normal text-sm">
				<p>The shipping price will be calculated at checkout.</p>
				<p>Items will remain in your cart for 24h but they are not reserved.</p>
			</div>
			<div className="mt-10 flex gap-x-5 justify-center font-normal text-sm">
				<p className="font-semibold uppercase text-lg">Subtotal: </p>
				<p className="font-semibold text-lg">{total}€</p>
			</div>
			<button
				className="uppercase w-full p-3 bg-black text-white mt-10 hover:bg-black/80"
				type="submit"
			>
				Check out
			</button>
		</div>
	);
});
