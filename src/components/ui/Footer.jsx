import { Flex } from "antd";
import { MdKeyboardArrowRight } from "react-icons/md";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { MdCopyright } from "react-icons/md";
import { FaLinkedinIn } from "react-icons/fa";
const Footer = () => {
    return (
        <Flex className="bg-[#1B1F25] flex-col space-y-10 w-[100%] min-h-[26rem] ">
            <Flex className="grid-cols-5 gap-10 grid text-gray-500 w-[90%] mx-auto pt-16">
                <Flex className="flex-col space-y-7 text-[1.1rem] roboto-normal">
                    <Flex className="space-x-4 items-center decoration-1 underline underline-offset-4">
                        <p>About us </p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center decoration-1 underline underline-offset-4">
                        <p>Our impact </p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center decoration-1 underline underline-offset-4">
                        <p>Events </p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center  decoration-1 underline underline-offset-4">
                        <p>News, blogs & case studies</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center decoration-1 underline underline-offset-4">
                        <p>Careers</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                </Flex>
                <Flex className="flex-col space-y-7 text-[1.1rem] roboto-normal">
                    <Flex className="space-x-4 items-center decoration-1 underline underline-offset-4">
                        <p>Book a demo </p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center decoration-1 underline underline-offset-4">
                        <p>Contact us</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center decoration-1 underline underline-offset-4">
                        <p>Customer hub</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center decoration-1 underline underline-offset-4">
                        <p>Terms of use, Privacy and Intellectual Property</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center underline decoration-1 underline-offset-4">
                        <p>Cookies</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                </Flex>
                <Flex className="flex-col space-y-7 text-[1.1rem] roboto-normal">
                    <Flex className="space-x-4 items-center underline decoration-1 underline-offset-4">
                        <p>Primary schools</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center underline decoration-1 underline-offset-4">
                        <p>Secondary schools</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center underline decoration-1 underline-offset-4">
                        <p>Independent schools</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center underline  decoration-1 underline-offset-4">
                        <p>International schools</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center underline decoration-1 underline-offset-4">
                        <p>Tutoring businesses</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                </Flex>
                <Flex className="flex-col space-y-7 text-[1.1rem] roboto-normal">
                    <Flex className="space-x-4 items-center underline decoration-1 underline-offset-4">
                        <p>Home learning</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center underline decoration-1 underline-offset-4">
                        <p>Knowledge Hub</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center underline decoration-1 underline-offset-4">
                        <p>Apprenticeships and Training Providers</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center underline decoration-1 underline-offset-4">
                        <p>AP and PRU</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                    <Flex className="space-x-4 items-center underline decoration-1 underline-offset-4">
                        <p>Multi-Academy Trusts</p>
                        <MdKeyboardArrowRight />
                    </Flex>
                </Flex>
                <Flex className="flex-col space-y-7 text-[0.9rem] items-end roboto-medium">
                    <Flex className="pl-20">
                        <img src="/logo1.png" alt="" className="h-[2.6rem]" />
                    </Flex>
                    <Flex className="flex-col">
                        <p>15 Alfred Place</p>
                        <p>London</p>
                        <p>WC1E 7EB</p>
                        <p>View on Google Maps</p>
                    </Flex>
                </Flex>
            </Flex>
            <hr className="w-[90%] mx-auto bg-gray-500" />
            <Flex className="flex-col space-y-2 pb-7 w-[90%] mx-auto text-gray-500 ">
                <Flex className="space-x-8">
                    <Flex className="space-x-4 text-[1.4rem]">
                        <FaTwitter />
                        <FaLinkedinIn />
                        <FaFacebookF />
                        <FaInstagram />
                    </Flex>
                    <Flex className="space-x-2 items-center">
                        < MdCopyright />
                        <p>2025 Nilespark Limited</p>
                    </Flex>
                </Flex>
                <Flex>
                    {/* <p>Nilespark is a registered business in England and Wales (08482934), VAT no 209503623</p> */}
                </Flex>
            </Flex>

        </Flex>
    );
};

export default Footer;