import { getSpecificProduct } from "@/lib/requests";
import { ItemCard } from "@/app/ui/shop/item-card";

type PageProps = {
	params: {
		product: string;
	};
};

function getId(product: string) {
	// Accessing the url params and getting the id
	const rightHyphen = product.lastIndexOf("-");
	const id = product.slice(rightHyphen + 1); // +1 to remove the hyphen
	return id;
}

export default async function ShopId({ params }: PageProps) {
	const paramsHolder = await params;
	const productId = getId(paramsHolder.product);
	const productArray = await getSpecificProduct(Number(productId));
	const product = productArray[0];

	if (!product) {
		return <div>Product not found</div>;
	}

	return (
		<div className="w-full flex mt-36 justify-center">
			<ItemCard requestedItem={product} />
		</div>
	);
}
