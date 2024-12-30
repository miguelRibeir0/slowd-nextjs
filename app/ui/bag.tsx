import React from "react";

interface BagProps {
	isBagOpen: boolean;
}

export const Bag = React.forwardRef<HTMLDivElement, BagProps>(function Bag(
	{ isBagOpen },
	ref,
) {
	return (
		<div
			ref={ref}
			className={`h-screen w-[250px] lg:w-[400px] bg-white fixed top-0 right-0 z-20 p-7 font-semibold transition-transform ease-in-out duration-300 ${
				isBagOpen ? "translate-x-0" : "translate-x-full"
			}`}
		>
			<h2 className="mt-20 text-xl font-bold italic">Your Items</h2>
			<div className="mt-10">
				<div className="w-full h-[1px] bg-black" />
				<div className="w-full h-[1px] bg-black mt-48" />
			</div>
			<div className="mt-10 text-center font-normal text-sm">
				<p>The shipping price will be calculated at checkout.</p>
				<p>Items will remain in your cart for 24h but they are not reserved.</p>
			</div>
			<div className="mt-10 flex gap-x-5 justify-center font-normal text-sm">
				<p className="font-semibold uppercase text-lg">Subtotal: </p>
				<p className="font-semibold text-lg">128€</p>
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
