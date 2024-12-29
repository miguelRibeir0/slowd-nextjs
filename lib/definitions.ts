export interface Product {
	id: string;
	name: string;
	price: number;
	image_url: string;
	image_url_hover: string;
	previous_price: number | null;
	sale: boolean;
}

export interface ProductCardProps {
	product: Product;
}
