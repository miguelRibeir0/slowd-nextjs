const server = process.env.SERVER_URL;

export async function getProducts() {
	const ans = await fetch(`${server}/slowd-nextjs/products`);
	const data = await ans.json();

	return data;
}

export async function getSpecificProduct(id: number) {
	const ans = await fetch(`${server}/slowd-nextjs/products/${id}`);
	const data = await ans.json();

	return data;
}
