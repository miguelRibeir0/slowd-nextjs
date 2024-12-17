"use client";

import Link from "next/link";
import { archivo } from "@/app/ui/fonts";
import { useState } from "react";
import { HorizontalHeaderLeft } from "./horizontal-nav-left";
import { Bag } from "./bag";

export function NavBar() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isBagOpen, setisBagOpen] = useState(false);
	return (
		<div
			className={`w-full fixed top-0 z-30 flex justify-between items-center p-6 shadow-sm bg-white ${archivo.className}`}
		>
			<div className="w-32">
				<span
					className="font-bold text-xl italic cursor-pointer"
					onClick={() => setIsMenuOpen(!isMenuOpen)}
				>
					Shop
				</span>
				<HorizontalHeaderLeft isMenuOpen={isMenuOpen} />
			</div>
			<div className="w-32 flex items-center justify-center">
				<Link href="/">
					<img src="slowd_logo.png" alt="brand logo" className="w-24" />
				</Link>
			</div>
			<ul className="w-32 font-semibold text-right">
				<li className="cursor-pointer" onClick={() => setisBagOpen(!isBagOpen)}>
					Bag
				</li>
			</ul>
			<Bag isBagOpen={isBagOpen} />
		</div>
	);
}
