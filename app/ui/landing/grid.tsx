import Image from "next/image";
import { Caroussel } from "@/app/ui/landing/caroussel";

export function Grid() {
	return (
		<div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
			<div className="h-[800px] w-full flex justify-start">
				<video autoPlay loop muted playsInline className="object-cover w-full">
					<source src="/studio_video.mp4" type="video/mp4" />
				</video>
			</div>
			<div className="h-[800px] w-full flex justify-start relative">
				<Image
					src={"/image-3.webp"}
					alt="test"
					width={1000}
					height={800}
					className="w-full h-full object-cover"
					priority
				/>
			</div>
			<div className="h-[800px] w-full flex justify-start">
				<Image
					src={"/image-0.webp"}
					alt="test"
					width={1000}
					height={800}
					className="w-full h-full object-cover"
					priority
				/>
			</div>
			<div className="h-[700px] lg:h-[800px] w-full flex justify-center items-center">
				<Caroussel />
			</div>
			<div className="h-[800px] w-full flex justify-start">
				<Image
					src={"/image-1.webp"}
					alt="test"
					width={1000}
					height={800}
					className="w-full h-full object-cover"
				/>
			</div>
			<div className="h-[800px] w-full flex justify-start">
				<Image
					src={"/image-2.webp"}
					alt="test"
					width={1000}
					height={800}
					className="w-full h-full object-cover"
				/>
			</div>
		</div>
	);
}
