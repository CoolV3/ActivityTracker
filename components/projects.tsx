import Link from "next/link";
import Image from "next/image"

export default function ProjectsComponent() {


    const projects = [
        {
            name: "Test Project 1 Title",
            shortDescription: "This is a short description. This is a short description. This is a short description. This is a short description. This is a short description. This is a short description. This is a short description. This is a short description. This is a short description. This is a short description. This is a short description. This is a short description. This is a short description. ",
            attachedImages: [{alt: "Image 1", link: "/image1"}, {alt: "Picture2", link: "/image2"}],
            attachedLinks: [{link: "https://github.com", name: "Github Test"}],
            year: 2026,
            date: "04.24"
        }
    ]


    return (
        <div className="w-full h-full p-20">
            <div className="items-center justify-center flex flex-col gap-10">
                {projects.map((project, index) => (
                    <div key={index} className="relative border-2 max-h-70 rounded-2xl bg-gray-100 duration-500 hover:border-amber-500 border-gray-300 transition-colors p-10 min-w-200">
                        <div className="text-black flex justify-between gap-5">

                            <div className="flex gap-5">
                                <div className="relative h-48 w-28 hover:w-48 shrink-0 overflow-hidden rounded-2xl  group hover:w-full transition-all">
                                    <Image alt={"A Image from the project"} width={1000} height={1000} src={"/test-image.png"} className="h-full w-full rounded-2xl object-cover l group-hover:max-h-full group-hover:w-200"/>
                                </div>

                                <div className="flex flex-col gap-5">
                                    <div className="relative h-21 w-28 hover:w-48 shrink-0 overflow-hidden rounded-2xl  group hover:h-auto transition-all">
                                        <Image alt={"A Image from the project"} width={1000} height={1000} src={"/test-image.png"} className="h-full w-full rounded-2xl object-cover l group-hover:max-h-full group-hover:w-200"/>
                                    </div>

                                    <div className="relative h-21 w-28 hover:w-48 shrink-0 overflow-hidden rounded-2xl  group hover:h-auto transition-all">
                                        <Image alt={"A Image from the project"} width={1000} height={1000} src={"/test-image.png"} className="h-full w-full rounded-2xl object-cover l group-hover:max-h-full group-hover:w-200"/>
                                    </div>
                                </div>
                            </div>

                            <div className="text-black flex justify-between flex-col">
                                <div>
                                    <h1 className="font-bold text-3xl">{project.name}</h1>
                                    <p className="py-2">{project.shortDescription}</p>
                                </div>
                                <div className="absolute bottom-0 right-0 p-5">
                                    <Link href={`/projects/${project.name}`} className="px-6 py-3 bg-linear-to-br from-amber-300 to-amber-500 hover:from-amber-400 hover:to-amber-600 duration-400 transition-colors rounded-2xl">See More</Link>
                                </div>
                            </div>

                        </div>

                    </div>
                ))}
            </div>
        </div>
    )
}