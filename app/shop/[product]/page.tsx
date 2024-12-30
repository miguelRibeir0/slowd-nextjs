import { getSpecificProduct } from "@/lib/requests";
import { ItemCard } from "@/app/ui/shop/item-card";

interface PageProps {
	params: Promise<{
		product: string;
	}>;
}

async function getId(params: Promise<{ product: string }>) {
	const resolvedParams = await params;
	// Accessing the url params and getting the id
	const rightHyphen = resolvedParams.product.lastIndexOf("-");
	return resolvedParams.product.slice(rightHyphen + 1); // +1 to remove the hyphen
}

export default async function ShopId({ params }: PageProps) {
	const productId = await getId(params);
	const productArray = await getSpecificProduct(Number(productId));
	const product = productArray[0];

	if (!product) {
		return <div>Product not found</div>;
	}

	return (
		<div className="w-full flex lg:mt-36 justify-center items-center">
			<ItemCard requestedItem={product} />
		</div>
	);
}
