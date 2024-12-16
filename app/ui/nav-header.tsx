import Link from "next/link";
import { archivo } from "@/app/ui/fonts";

export function NavBar() {
	return (
		<div
			className={`w-full fixed top-0 z-10 flex justify-between items-center p-6 shadow-sm bg-white ${archivo.className}`}
		>
			<div className="w-32">
				<span className="font-bold text-xl italic cursor-pointer">Shop</span>
			</div>
			<div className="w-32 flex items-center justify-center">
				<Link href="/">
					<img src="slowd_logo.png" alt="brand logo" className="w-24" />
				</Link>
			</div>
			<ul className="w-32 font-semibold">
				<li className="flex justify-between">
					<Link href="/profile">Search</Link>
					<Link href="/profile">Bag</Link>
				</li>
			</ul>
		</div>
	);
}
