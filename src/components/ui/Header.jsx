import { Flex } from "antd";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";

const Header = () => {
    return (
        <Flex className="w-[100%] flex-col">
            <Navbar/>
            <Outlet/>
            <Footer/>
        </Flex>
    );
};

export default Header;