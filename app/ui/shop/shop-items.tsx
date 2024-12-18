import Image from "next/image";

export function ShopItems() {
	return (
		<div className="grid grid-cols-1 lg:grid-cols-2  xl:grid-cols-4 mb-20">
			<div className="border-black border-1 [border-right-width:0.5px] [border-bottom-width:0.5px]">
				<div className="h-96 w-full flex items-center justify-center">
					<Image src="/item-3.png" alt="Product" width={350} height={350} />
				</div>
				<div className="w-full border-t-[1px] border-black">
					<div className="flex items-center justify-between p-5">
						<h3 className="font-bold italic uppercase text-sm">Product 1</h3>
						<p>$100</p>
					</div>
				</div>
			</div>
			<div className="border-black border-1 [border-right-width:0.5px] [border-bottom-width:0.5px]">
				<div className="h-96"></div>
				<div className="w-full border-t-[1px] border-black">
					<div className="flex items-center justify-between p-5">
						<h3 className="font-bold italic uppercase text-sm">Product 1</h3>
						<p>$100</p>
					</div>
				</div>
			</div>
			<div className="border-black border-1 [border-right-width:0.5px] [border-bottom-width:0.5px]">
				<div className="h-96"></div>
				<div className="w-full border-t-[1px] border-black">
					<div className="flex items-center justify-between p-5">
						<h3 className="font-bold italic uppercase text-sm">Product 1</h3>
						<p>$100</p>
					</div>
				</div>
			</div>
			<div className="border-black border-1 [border-right-width:0.5px] [border-bottom-width:0.5px]">
				<div className="h-96"></div>
				<div className="w-full border-t-[1px] border-black">
					<div className="flex items-center justify-between p-5">
						<h3 className="font-bold italic uppercase text-sm">Product 1</h3>
						<p>$100</p>
					</div>
				</div>
			</div>
			<div className="border-black border-1 [border-right-width:0.5px] [border-bottom-width:0.5px]">
				<div className="h-96"></div>
				<div className="w-full border-t-[1px] border-black">
					<div className="flex items-center justify-between p-5">
						<h3 className="font-bold italic uppercase text-sm">Product 1</h3>
						<p>$100</p>
					</div>
				</div>
			</div>
		</div>
	);
}
