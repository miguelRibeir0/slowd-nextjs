import React from "react";
import Link from "next/link";

interface HorizontalHeaderLeftProps {
	isMenuOpen: boolean;
}

export const HorizontalHeaderLeft = React.forwardRef<
	HTMLDivElement,
	HorizontalHeaderLeftProps
>(({ isMenuOpen }, ref) => {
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
						<Link href="/shop">New</Link>
					</li>
					<li>
						<Link href="/shop">T-shirts</Link>
					</li>
					<li>
						<Link href="/" className="opacity-30 cursor-not-allowed">
							Accessories
						</Link>
					</li>
					<li>
						<Link href="/" className="opacity-30 cursor-not-allowed">
							Combos
						</Link>
					</li>
					<li>
						<Link href="/shop" className="text-red-600">
							Summer Sale
						</Link>
					</li>
					<li>
						<Link href="/shop">All</Link>
					</li>
				</ul>
				<ul className="mt-20 uppercase flex flex-col gap-y-3">
					<li>
						<Link href="/shop">Collection</Link>
					</li>
					<li>
						<Link href="/shop">Stores</Link>
					</li>
				</ul>
			</nav>
		</div>
	);
});
