


import Image from "next/image"
import cat from '../../../public/images/cat.jpg'
import Counter from "@/components/Counter"
function page() {
    return (
        <>
            <div className="text-center  flex justify-evenly" >
                <Image className="aspect-[2/2] object-cover" src={cat} alt="No Image" width={400} />
                <Image className="aspect-[2/2] object-cover" src={cat} alt="No Image" width={400} />

            </div>
            <Counter />
        </>
    )
}

export default page
