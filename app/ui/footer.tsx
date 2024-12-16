import Image from "next/image";

export function Footer() {
	return (
		<footer className="w-full h-36 bg-black text-white flex justify-around items-center pt-3">
			<p>Boring info</p>
			<Image
				src={"/slowd_logo.png"}
				width={100}
				height={100}
				className="invert"
				alt="logo footer"
			/>
			<p>Boring legal info</p>
		</footer>
	);
}
