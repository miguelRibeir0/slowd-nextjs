export interface Product {
	id: string;
	name: string;
	price: number;
	previous_price: number;
	image_url: string;
	image_url_hover: string;
}

export interface ProductCardProps {
	product: Product;
}
