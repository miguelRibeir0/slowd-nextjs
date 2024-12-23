import { Filter } from "lucide-react";
import { ShopItems } from "@/app/ui/shop/shop-items";

export default function Shop() {
	return (
		<div className="min-h-screen">
			<section className="lg:mt-20 mt-10 w-full flex items-center justify-between border-[1px] border-black p-5 py-8">
				<h3 className="font-bold italic text-lg">All</h3>
				<p>12 products</p>
				<span className="flex items-center gap-x-2 cursor-pointer">
					<p>Filter</p>
					<Filter size={15} />
				</span>
			</section>
			<section>
				<ShopItems />
			</section>
		</div>
	);
}
