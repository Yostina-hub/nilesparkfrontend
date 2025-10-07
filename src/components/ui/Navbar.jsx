import { Flex } from "antd";
import { HiUserCircle } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate()
    return (
        <Flex className="pt-2  space-y-3 flex-col">
            <Flex className="w-[100%] justify-end">
                <Flex onClick={() => navigate('/logins')} className="items-center cursor-pointer border mr-20 mt-2 border-gray-300 space-x-3 px-4 py-2 rounded-full">
                    <HiUserCircle className="text-gray-500 text-[1.6rem]" />
                    <p className="roboto-medium text-gray-500">Account Login</p>
                </Flex>
            </Flex>
            <hr />
            <Flex className="items-center w-[65%] justify-between">
                <Flex className="pl-20">
                    <img src="/logo.png" alt="" className="h-[3.7rem]" />
                </Flex>
                <Flex className="space-x-8 roboto-medium">
                    <p>For Educators</p>
                    <p>For Parents</p>
                    <p>About Us</p>
                    <p>Free resources</p>
                    <p>APIs</p>
                </Flex>
            </Flex>
            <hr/>
        </Flex>
    );
};

export default Navbar;