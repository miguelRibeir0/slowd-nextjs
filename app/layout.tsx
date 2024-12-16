import type { Metadata } from "next";
import { archivo } from "@/app/ui/fonts";
import { NavBar } from "@/app/ui/nav-header";
import { Footer } from "@/app/ui/footer";
import "@/app/ui/globals.css";

export const metadata: Metadata = {
	title: "SLOWD NextJS",
	description: "Exploring NextJS by building a e-commerce website",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className="antialiased font-sans">
				<NavBar />
				<div className="h-[85px]" /> {/* nav filler */}
				<div className={archivo.className}>{children}</div>
				<Footer />
			</body>
		</html>
	);
}
