import { Flex, Input } from "antd";
import { CiCalendarDate, CiUser } from "react-icons/ci";
import { MdOutlineMail } from "react-icons/md";

const StudentProfile = () => {
    return (
        <Flex className="bg-[#F3F2EF] flex-col pt-[2rem] pl-[5rem] h-screen w-[100%]">
            <Flex className="bg-[#ffffff] justify-around  pt-6 rounded-t-3xl items-center w-[96%]">
                <Flex className=" h-[8rem] items-center px-3  space-x-4">
                    <img src="./user.png" alt="" className="rounded-full h-[6rem]" />
                    <Flex className="flex-col leading-[2.3rem]">
                        <p className="text-[2rem] roboto-normal text-[#000]/70">Student</p>
                        <p className="text-[1.6rem] roboto-semibold text-[#000]/70">student17962@Nilespark</p>
                    </Flex>
                </Flex>
                <Flex className="flex-col relative space-y-5">
                    <Flex className="space-x-5 pr-10">
                        <p className=" text-[1rem] underline underline-offset-4 roboto-medium py-1 text-black rounded-full">Add email</p>
                        <p className=" text-[1rem] roboto-medium py-1 text-black rounded-full">Change username</p>
                        <p className="text-[1rem] roboto-medium py-1 text-black rounded-full">Change password</p>
                    </Flex>
                    <Flex className="shadow space-y-5 flex-col absolute top-[2rem] w-[24rem] border mr-3 h-[18rem] rounded-lg p-3">
                        <p className="roboto-semibold text-[1.4rem]">Add Email</p>
                        <Flex className="flex-col space-y-2">
                            <p className="roboto-normal">Type your new email address</p>
                            <Input />
                        </Flex>
                        <Flex className="flex-col space-y-2">
                            <p className="roboto-normal">Confirm your new email address</p>
                            <Input />
                        </Flex>
                        <Flex className=" mx-auto px-6 text-white rounded-md py-1 cursor-pointer hover:bg-[#DF043A]/70 bg-[#DF043A]">
                            <p>Save</p>
                        </Flex>
                    </Flex>
                </Flex>
            </Flex>
            <Flex className="flex-col space-y-4 bg-[#ffffff] text-[#000]/70 w-[96%] min-h-[20rem] px-20 rounded-b-2xl shadow ">
                <p className="text-[1.7rem] roboto-semibold ">Details</p>
                <Flex className="items-center space-x-2">
                    <CiUser className="text-[2rem]" />
                    <p className="font-medium">student17962@Nilespark</p>
                </Flex>
                <Flex className="items-center space-x-2">
                    <MdOutlineMail className="text-[2rem]" />
                    <p className="font-medium">student17962@Nilespark</p>
                </Flex>
                <Flex className="items-center space-x-2">
                    <CiCalendarDate className="text-[2rem]" />
                    <p className="">26/11/2010</p>
                </Flex>

            </Flex>

        </Flex>
    );
};

export default StudentProfile;