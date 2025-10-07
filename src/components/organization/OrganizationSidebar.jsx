import { Flex } from "antd";
import { useState } from "react";
import { AiOutlinePoweroff } from "react-icons/ai";
import { BsHexagonFill, BsQuestionCircle } from "react-icons/bs";
import { FaRegUser, FaUser, FaUserCircle } from "react-icons/fa";
import { Outlet, useNavigate } from "react-router-dom";
import { LuLayoutDashboard } from "react-icons/lu";
import { SlOrganization } from "react-icons/sl";

const OrganizationSidebar = () => {
    const navigate = useNavigate();
    const location = window.location.pathname;
    const route = [
        { path: '/courses-paths', icon: '/10001.svg', title: 'Dashboard' },
        { path: '/courses-list', icon: '/10002.svg', title: 'Dashboard' },
    ]
    const [routes, setRoutes] = useState(location)
    const [modal, setModal] = useState(false);
    const handleRoute = (path) => {
        setRoutes(path)
        navigate(path)
    }

    const handleProfile = () => {
        setModal(!modal);
    }
    const handleNavigate = () => {
        navigate('/profile')
        setModal(false);
    }
    return (
        <Flex className="w-[100%] overflow-hidden ">
            <Flex className="justify-between items-center flex-col border-r-[0.4px]  border-[#fff]/20 w-[4rem] z-30 bg-[#21272F] fixed h-screen ">
                <Flex className="flex-col space-y-4 w-[4rem] ">
                    {route.map((item, index) => (
                        <Flex onClick={() => handleRoute(item?.path)} className={` ${item?.path === location ? 'bg-[#0BACFE]' : ''} cursor-pointer py-[0.87rem] flex-col items-center`}>
                            <img src={item?.icon} alt="path" className={` ${item?.path === '/student-dashboard' ? ' h-[3rem] w-[3rem] m-[-0.6rem]' : 'h-[2.2rem] w-[3rem]'} `} />
                        </Flex>
                    ))}
                    <Flex onClick={() => handleRoute('/organization-dashboard')} className={` ${'/organization-dashboard' === location ? 'bg-[#0BACFE]' : ''} cursor-pointer py-[0.87rem] flex-col items-center`}>
                        <SlOrganization className="text-white text-[2rem]" />
                    </Flex>
                    <Flex onClick={() => handleRoute('/teachers-dashboard')} className={` ${'/teachers-dashboard' === location ? 'bg-[#0BACFE]' : ''} cursor-pointer py-[0.87rem] flex-col items-center`}>
                        <LuLayoutDashboard className="text-white text-[2rem]" />
                    </Flex>
                </Flex>
                <Flex className="flex-col space-y-5 items-center mb-3">
                    <Flex className=" p-[0.4rem] cursor-pointer">
                        <BsQuestionCircle className="text-[1.8rem] hover:text-white text-gray-500" />
                    </Flex>
                    <Flex onClick={handleProfile} className=" hover:scale-110 cursor-pointer p-[0.4rem]">
                        <img src="/profile.png" alt="login" className="h-[2.7rem] rounded-full " />
                    </Flex>
                    {modal &&
                        <Flex className="absolute bottom-[0.8rem] z-40 items-end left-[4.5rem]">
                            <Flex className="flex-col shadow-md border space-y-2 bg-[#FFFFFF] z-10 left-[2rem] h-[10rem] rounded-2xl w-[20rem]">
                                <p className="text-[1.2rem] px-4 pt-3 roboto-semibold text-[#000]/80">Student  <span className="text-[1.05rem] pl-2">Student17962@Nilespark</span></p>
                                <hr />
                                <Flex onClick={handleNavigate} className="cursor-pointer px-4 py-2 hover:text-white hover:bg-[#0BACFE] items-center space-x-2 roboto-semibold text-[#000]/70">
                                    <FaRegUser />
                                    <p className="text-[0.85rem]">My Profile</p>
                                </Flex>
                                <Flex onClick={{}} className="cursor-pointer px-4 py-2 hover:text-white hover:bg-[#0BACFE] items-center space-x-2 roboto-semibold text-[#000]/70">
                                    <AiOutlinePoweroff />
                                    <p className="text-[0.85rem]">Sign out</p>
                                </Flex>
                            </Flex>
                        </Flex>
                    }
                </Flex>
            </Flex>
            <Flex className={`min-h-screen w-[100%] `}>
                <Flex className="w-[100%] ">
                    <Outlet />
                </Flex>
            </Flex>

        </Flex >
    );
};

export default OrganizationSidebar;