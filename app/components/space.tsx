
import { TiSocialFacebook } from "react-icons/ti";
import { FaInstagram } from "react-icons/fa";
import { TiSocialTwitter } from "react-icons/ti";
import { FaPinterest } from "react-icons/fa6";



export default function Space() {
    return (
        <div>
            <div className="flex gap-5 p-2   lg:ml-[100px] xl:ml-[550px]">
                <TiSocialFacebook className="h-10 w-10 rounded-full bg-gray-200 p-1 lg:h-12 lg:w-12" />
                <FaInstagram className="h-10 w-10 rounded-full bg-gray-200 p-2 lg:h-12 lg:w-12 lg:p-3" />
                <TiSocialTwitter className="h-10 w-10 rounded-full bg-gray-200 p-2 lg:h-12 lg:w-12" />
                <FaPinterest className="h-10 w-10 rounded-full bg-gray-200 p-2 lg:h-12 lg:w-12" />
            </div>
        </div>
    )
}