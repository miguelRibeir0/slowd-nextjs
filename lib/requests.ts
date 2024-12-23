const server = process.env.server;

export async function getProducts() {
	const ans = await fetch(`${server}/slowd-nextjs/products`);
	const data = await ans.json();

	return data;
}
