import { Flex } from "antd";
import { FaChalkboardTeacher, FaSchool, FaUserGraduate } from "react-icons/fa";
import { RiParentFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";

const MainLogin = () => {
    const navigate = useNavigate();
    return (
        <Flex className="flex-col  w-[100%] overflow-hidden relative h-screen ">
            <img src="/logins.png" alt=" " className="absolute top-[20rem] right-0 object-cover"/>
             <img src="/logins.png" alt=" " className="absolute bottom-[13rem] rotate-180 left-[-5rem] object-cover"/>
            <Flex className="justify-center pt-20 w-[100%]">
                <img src="./logo.png" alt="login" className="h-[6rem] mb-5" />
            </Flex >
            <Flex className="pt-20 space-x-7 h-[100%] justify-center">
                <Flex onClick={() => navigate('/loginTeacher')} className="backdrop-blur p-2 flex-col items-center justify-center pt-5 hover:border-b-[#023573] hover:border-l-[#023573] hover:border-2 cursor-pointer hover:-translate-y-4 translation duration-150 ease-in-out bg-white/40 shadow-md w-[20rem] h-[15rem] border rounded-xl">
                    <FaChalkboardTeacher className="text-[5rem] text-[#023573]" />
                    <p className="roboto-semibold text-[1.9rem]">Sign In</p>
                    <p className="roboto-normal text-[1rem]">I am a Teacher</p>
                </Flex>
                <Flex onClick={() => navigate('/loginParent')} className="backdrop-blur p-2 flex-col items-center justify-center pt-5 hover:-translate-y-4 hover:border-b-[#023573] hover:border-l-[#023573] cursor-pointer hover:border-2 translation duration-150 ease-in-out bg-white/40 shadow-md w-[20rem] h-[15rem] border rounded-xl">
                    <RiParentFill className="text-[5rem] text-[#023573]" />
                    <p className="roboto-semibold text-[1.9rem]">Sign In</p>
                    <p className="roboto-normal text-[1rem]">I am a Parent</p>
                </Flex>
                <Flex onClick={() => navigate('/login')} className="backdrop-blur p-2 flex-col items-center justify-center pt-5 hover:-translate-y-4 translation hover:border-b-[#023573] cursor-pointer hover:border-l-[#023573] hover:border-2 duration-150 ease-in-out bg-white/40 shadow-md w-[20rem] h-[15rem] border rounded-xl">
                    <FaUserGraduate className="text-[5rem] text-[#023573]" />
                    <p className="roboto-semibold text-[1.9rem]">Sign In</p>
                    <p className="roboto-normal text-[1rem]">I am a Student</p>
                </Flex>
                <Flex onClick={() => navigate('/loginOrganization')} className="backdrop-blur p-2 flex-col items-center justify-center pt-5 hover:-translate-y-4 translation duration-150 hover:border-b-[#023573] cursor-pointer hover:border-l-[#023573] hover:border-2 ease-in-out bg-white/40 shadow-md w-[20rem] h-[15rem] border rounded-xl">
                    <FaSchool className="text-[5rem] text-[#023573]" />
                    <p className="roboto-semibold text-[1.9rem]">Sign In</p>
                    <p className="roboto-normal text-[1rem]">I am a School</p>
                </Flex>
            </Flex>
        </Flex >
    );
};

export default MainLogin;