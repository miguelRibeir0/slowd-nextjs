"use client";

import Link from "next/link";
import { archivo } from "@/app/ui/fonts";
import { useState, useRef, useEffect } from "react";
import { HorizontalHeaderLeft } from "./horizontal-nav-left";
import { Bag } from "./bag";

export function NavBar() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isBagOpen, setisBagOpen] = useState(false);
	const headerRef = useRef<HTMLDivElement>(null);
	const menuRef = useRef<HTMLDivElement>(null);
	const bagRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const shouldOpenBag = sessionStorage.getItem("triggerBagOpen");
		if (shouldOpenBag) {
			setisBagOpen(true);
			sessionStorage.removeItem("triggerBagOpen");
		}
	}, []);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				// If the user clicks anywhere thats not the ref components it closes them
				headerRef.current &&
				!headerRef.current.contains(event.target as Node) &&
				menuRef.current &&
				!menuRef.current.contains(event.target as Node) &&
				bagRef.current &&
				!bagRef.current.contains(event.target as Node)
			) {
				setIsMenuOpen(false);
				setisBagOpen(false);
			}
		};
		// Adding the event listener when the component mounts
		document.addEventListener("mousedown", handleClickOutside);
		// Removing on unmount
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	return (
		<>
			<header
				ref={headerRef}
				className={`w-full fixed top-0 z-30 flex justify-between items-center p-6 shadow-sm bg-white ${archivo.className}`}
			>
				<div className="w-32">
					<span
						className="font-bold text-lg lg:text-xl italic cursor-pointer"
						onClick={() => setIsMenuOpen(!isMenuOpen)}
					>
						Shop
					</span>
				</div>
				<div className="w-32 flex items-center justify-center">
					<Link href="/">
						<img src="/slowd_logo.png" alt="brand logo" className="w-24" />
					</Link>
				</div>
				<div className="w-32 font-semibold text-right">
					<span
						className="cursor-pointer"
						onClick={() => setisBagOpen(!isBagOpen)}
					>
						Bag
					</span>
				</div>
			</header>
			<HorizontalHeaderLeft
				ref={menuRef}
				isMenuOpen={isMenuOpen}
				onClose={() =>
					setTimeout(() => {
						setIsMenuOpen(false);
					}, 300)
				}
			/>
			<Bag ref={bagRef} isBagOpen={isBagOpen} />
		</>
	);
}
