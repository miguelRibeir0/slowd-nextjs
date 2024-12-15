import Image from "next/image";

export default function Home() {
	return (
		<div className="grid grid-cols-2 min-h-screen">
			<div className="h-[70%] w-full flex justify-start">
				<Image
					src={
						"https://personal-static-files-cdn.fra1.cdn.digitaloceanspaces.com/TOBIS/Steel%20Mugs%20Minimalistic%20Mockup.jpg"
					}
					alt="test"
					width={500}
					height={500}
					className="w-full h-full object-cover"
					priority
				/>
			</div>
			<div className="h-[70%] w-full flex justify-start">
				<Image
					src={
						"https://personal-static-files-cdn.fra1.cdn.digitaloceanspaces.com/TOBIS/Steel%20Mugs%20Minimalistic%20Mockup.jpg"
					}
					alt="test"
					width={500}
					height={500}
					className="w-full h-full object-cover"
					priority
				/>
			</div>
		</div>
	);
}
