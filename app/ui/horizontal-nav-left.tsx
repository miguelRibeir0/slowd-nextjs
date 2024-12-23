import React from "react";
import Link from "next/link";

interface HorizontalHeaderLeftProps {
	isMenuOpen: boolean;
	onClose: () => void;
}

export const HorizontalHeaderLeft = React.forwardRef<
	HTMLDivElement,
	HorizontalHeaderLeftProps
>(({ isMenuOpen, onClose }, ref) => {
	return (
		<div
			ref={ref}
			className={`fixed top-0 left-0 h-screen w-[300px] bg-white z-20 transform transition-transform duration-300 ease-in-out ${
				isMenuOpen ? "translate-x-0" : "-translate-x-full"
			}`}
		>
			<nav
				className={`h-screen w-[300px] bg-white fixed top-0 -left-[300px] -z-10 p-7 font-semibold transition-all ease-in-out duration-300 ${
					isMenuOpen ? "left-[0px]" : "-left-[300px]"
				}`}
			>
				<ul className="mt-20 uppercase flex flex-col gap-y-3">
					<li>
						<Link href="/shop" onClick={onClose}>
							New
						</Link>
					</li>
					<li>
						<Link href="/shop" onClick={onClose}>
							T-shirts
						</Link>
					</li>
					<li>
						<Link
							href="/"
							className="opacity-30 cursor-not-allowed"
							onClick={onClose}
						>
							Accessories
						</Link>
					</li>
					<li>
						<Link
							href="/"
							className="opacity-30 cursor-not-allowed"
							onClick={onClose}
						>
							Combos
						</Link>
					</li>
					<li>
						<Link href="/shop" className="text-red-600" onClick={onClose}>
							Summer Sale
						</Link>
					</li>
					<li>
						<Link href="/shop" onClick={onClose}>
							All
						</Link>
					</li>
				</ul>
				<ul className="mt-20 uppercase flex flex-col gap-y-3">
					<li>
						<Link href="/shop" onClick={onClose}>
							Collection
						</Link>
					</li>
					<li>
						<Link href="/shop" onClick={onClose}>
							Stores
						</Link>
					</li>
				</ul>
			</nav>
		</div>
	);
});
