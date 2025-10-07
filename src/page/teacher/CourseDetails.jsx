import { Flex } from "antd";
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate, useParams } from "react-router-dom";

const CourseDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    return (
        <Flex className="flex-col w-[100%] ml-[4rem] bg-[#F3F2EF] pt-3">
            <Flex className="pl-[1.5rem] items-center space-x-3">
                <Flex onClick={() => navigate(-1)} className="cursor-pointer bg-[#0BACFE] rounded-full p-1 text-white">
                    <IoIosArrowBack className="text-[1.7rem]" />
                </Flex>
                <Flex className="flex-col leading-[1.6rem] ">
                    <p className="roboto-semibold text-[#000]/70  text-[1.6rem]">{id}</p>
                </Flex>
            </Flex>
            <div className={`z-10 mt-2 bg-white rounded-full h-[1px]  w-[100%] `} />
            <Flex className="w-[100%] h-[100%] ">
                <Flex className="flex-col space-y-3 w-[20%] pt-2 px-2">
                    <Flex className="w-[100%] justify-between">
                        <p className="roboto-semibold text-gray-500">Course Details</p>
                        <Flex onClick={() => navigate(-1)} className="cursor-pointer bg-gray-400 rounded-full p-1 text-white">
                            <IoIosArrowBack className="text-[1rem]" />
                        </Flex>
                    </Flex>
                    <Flex>
                        <Flex className="cursor-pointer space-x-3 bg-white w-[100%] hover:shadow-xl hover:-translate-y-1 translation duration-150 ease-in-out rounded-xl px-4 py-3 items-center">
                            <Flex className="relative w-[50px] h-[50px]  items-center  justify-center">
                                <Flex className="absolute inset-0 flex items-center justify-center bg-[url('/stu2.svg')] bg-contain rounded-full w-fit mx-auto">
                                    <img src="/stu3.svg" alt="path" className={` w-[8rem] h-[8rem] mx-auto `} />
                                </Flex>
                            </Flex>
                            <Flex className="flex-col  space-y-1 border px-4 rounded-lg pb-7 pt-2">
                                <p className="font-semibold text-[0.9rem] text-gray-500">{id}</p>
                            </Flex>
                        </Flex>
                    </Flex>
                    <Flex className="flex-col space-y-2">
                        <p className="roboto-medium">Subject</p>
                        <p className="bg-white p-2 roboto-medium text-gray-600 rounded-md">Geography</p>
                    </Flex>
                    <Flex className="flex-col space-y-2">
                        <p className="roboto-medium">Level</p>
                        <p className="bg-white p-2 roboto-medium text-gray-600 rounded-md">Geography</p>
                    </Flex>
                    <Flex className="flex-col space-y-2">
                        <p className="roboto-medium">Tags</p>
                        <p className=" p-2 roboto-medium text-gray-600 rounded-md">No Tags added</p>
                    </Flex>
                    <Flex className="flex-col space-y-2">
                        <p className="roboto-medium">Description</p>
                        <p className="bg-white p-2 roboto-medium text-gray-600 text-[0.9rem] leading-[1.5rem] rounded-md">Geography mapped to the AGCSE specification. This Course maps AQA and other additional nuggets.</p>
                    </Flex>
                </Flex>
                <div className={`z-10 mt-2 bg-white rounded-full h-[100%]  w-[1px] `} />
                <Flex className="p-4 space-x-5">
                    <Flex className="space-y-1  rounded-2xl flex-col bg-gray-200 p-4 h-fit w-[20rem]">
                        <p className="roboto-semibold pl-2 mb-1">1A: Coastal Landscapes & Processes</p>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                    </Flex>
                    <Flex className="space-y-1  rounded-2xl flex-col bg-gray-200 p-4 h-fit w-[20rem]">
                        <p className="roboto-semibold pl-2 mb-1">1A: Coastal Landscapes & Processes</p>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                        <Flex className="bg-white items-center space-x-1 px-2 py-[2px] rounded-2xl">
                            <span className="rounded-full h-[0.5rem] w-[0.5rem] bg-[#0BACFE]" />
                            <p className="truncate text-[0.9rem] roboto-medium">Diagnostic: Coastol Lanscaps & Processes</p>
                        </Flex>
                    </Flex>
                </Flex>
            </Flex>
        </Flex>
    );
};

export default CourseDetails;