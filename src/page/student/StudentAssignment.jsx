import { Flex } from "antd"
import { useState } from "react";
import { AiOutlineQuestionCircle } from "react-icons/ai";
import { FiAlertTriangle } from "react-icons/fi";

const assignments = [
    { subject: 'Geography', name: 'Year 10 HW w/c 15/7', detail: 'At home, complete the 2 nuggets set in constructive margins to reacp what we did last lesson and destructive margins tp prepare fro next.', Material: '2 Nuggets', Due: 'Tomorrow' },
    { subject: 'Geography', name: 'Year 10 HW w/c 15/7', detail: 'At home, complete the 2 nuggets set in constructive margins to reacp what we did last lesson and destructive margins tp prepare fro next.', Material: '2 Nuggets', Due: 'Last Week' },
    { subject: 'Geography', name: 'Year 10 HW w/c 15/7', detail: 'At home, complete the 2 nuggets set in constructive margins to reacp what we did last lesson and destructive margins tp prepare fro next.', Material: '2 Nuggets', Due: 'Tomorrow' },
    { subject: 'Geography', name: 'Year 10 HW w/c 15/7', detail: 'At home, complete the 2 nuggets set in constructive margins to reacp what we did last lesson and destructive margins tp prepare fro next.', Material: '2 Nuggets', Due: 'Last Week' },
    { subject: 'Geography', name: 'Year 10 HW w/c 15/7', detail: 'At home, complete the 2 nuggets set in constructive margins to reacp what we did last lesson and destructive margins tp prepare fro next.', Material: '2 Nuggets', Due: 'Tomorrow' },

]

const StudentAssignment = () => {
    const item = ['Due', 'Finished']
    const [choose, setChoose] = useState(item?.[0])
    return (
        <Flex className="bg-[url('./bg-stu2.png')]  bg-contain bg-repeat w-[100%] max-h-[43.45rem] pt-[3.3rem] pb-2">
            <Flex className="flex-col w-[96%] ml-[4rem] items-center overflow-y-scroll scrollbar-thin scrollbar-thumb-[#E2E8F0] scrollbar-track-[#283039]">
                <Flex className="fixed top-0 right-0 pl-[5rem] items-center border-b-[0.4px]  border-[#fff]/20  left-0 w-[100%] z-20 h-[3.8rem] bg-[#12161c]/40 backdrop-blur">
                    <p className="text-[1.4rem] text-white roboto-semibold">My Assignments</p>
                </Flex>
                <Flex className="flex-col relative w-[100%] pl-[1rem] pt-[1rem]  pb-[2rem] w-[100%]">
                    <Flex className="z-20 space-x-6">
                        {item?.map((itm, index) =>
                            <Flex onClick={() => setChoose(itm)} className={`flex-col space-y-1 justify-center items-center cursor-pointer ${itm === choose ? '' : ''}`}>
                                <p className={`${itm === choose && ' text-white'} text-gray-500 font-semibold text-[1.1rem]`}>{itm}</p>
                                <div className={`${itm === choose && 'bg-[#004AB3] '}  rounded-full h-[3px] w-[5rem]`} />
                            </Flex>
                        )}
                    </Flex>
                    <div className={`z-10 top-[3rem]  bg-gray-500 rounded-full h-[1px] absolute w-[95%] ml-1`} />
                </Flex>
                {choose === 'Due' ?
                    <Flex className="w-[97%] mx-auto">
                        {assignments.length === 0 ?
                            <Flex className="w-[50%] flex-col backdrop-blur  items-center min-h-[30rem]  rounded-[1.3rem]  bg-[#12161c]/40 ">
                                <Flex className="items-center space-x-2">
                                    <p className="text-white text-[1.4rem] font-medium pt-3">Due Assignments</p>
                                    <AiOutlineQuestionCircle className="mt-4 text-gray-300 text-[1.3rem]" />
                                </Flex>
                                <div className={`z-10 mt-2 bg-gray-500 rounded-full h-[1px]  w-[95%] ml-1`} />
                                <Flex className="flex-col justify-center pt-[13%] items-center">
                                    <img src="/ass.svg" alt="" className="pt-7 h-[6rem] invert" />
                                    <p className="text-gray-400 text-[0.9rem] mb-5 mt-2">No Assignments yet!</p>
                                </Flex>
                            </Flex>
                            :
                            <Flex className="w-[100%] space-x-7">
                                <Flex className="w-[60%] flex-col backdrop-blur pb-2 items-center min-h-[13rem]  rounded-[1.3rem]  bg-[#12161c]/40 ">
                                    <Flex className="items-center space-x-2">
                                        <p className="text-white text-[1.4rem] font-medium pt-3">Due Assignments</p>
                                        <AiOutlineQuestionCircle className="mt-4 text-gray-300 text-[1.3rem]" />
                                    </Flex>
                                    <Flex className="flex-col w-[100%] space-y-2 mt-4">
                                        <Flex className="text-white/50 roboto-medium text-[0.9rem] w-[100%] justify-between px-7">
                                            <p>Subject</p>
                                            <Flex className="space-x-24 ">
                                                <p>Material</p>
                                                <p>Due</p>
                                            </Flex>
                                        </Flex>
                                        {assignments?.map((item) =>
                                            <Flex className="flex-col space-y-1 text-white bg-[#333d48]/60 w-[96%] px-5 py-2 rounded-xl mx-auto">
                                                <Flex className="w-[100%]  justify-between">
                                                    <p className="text-[#004AB3] roboto-semibold">{item?.subject}</p>
                                                    <Flex className="text-[0.85rem] space-x-16">
                                                        <p>{item?.Material}</p>
                                                        <p>{item?.Due}</p>
                                                    </Flex>
                                                </Flex>
                                                <p className="roboto-semibold pt-3">{item?.name}</p>
                                                <p className="roboto-normal opacity-70 text-[0.9rem]">{item?.detail}</p>
                                                {item?.Due === 'Last Week' &&
                                                    <Flex className="flex-col space-y-3">
                                                        <hr className="" />
                                                        <Flex className="space-x-8 p-1 items-center">
                                                            <Flex className="roboto-medium text-[0.9rem] text-orange-400 items-center bg-orange-500/20 px-2 rounded-md space-x-2 ">
                                                                <FiAlertTriangle />
                                                                <p>Overdue</p>
                                                            </Flex>
                                                            <p className="roboto-medium text-[0.8rem] text-orange-400">Complete by Mon, 07 Apr, 2025</p>
                                                        </Flex>
                                                    </Flex>
                                                }
                                            </Flex>
                                        )}
                                    </Flex>
                                </Flex>
                                <Flex className="items-center w-[40%] flex-col backdrop-blur pb-2  min-h-[13rem]  rounded-[1.3rem]  bg-[#12161c]/40 ">
                                    <Flex className="items-center space-x-2">
                                        <p className="text-white text-[1.4rem] font-medium pt-3">Recent Feedback</p>
                                    </Flex>
                                    <hr/>
                                    <p className="text-white/40 mt-[20rem]">No recent feedback!</p>
                                </Flex>
                            </Flex>
                        }
                    </Flex>
                    :
                    <Flex className="w-[97%] flex-col backdrop-blur pl-5 min-h-[15rem]  rounded-[1.3rem]  bg-[#12161c]/40 ">
                        <Flex className="items-center space-x-2">
                            <p className="text-white text-[1.4rem] font-medium pt-3">Finished Assignments</p>
                        </Flex>
                        <div className={`z-10 mt-2 bg-gray-500 rounded-full h-[1px]  w-[98%] ml-1`} />
                        <Flex className="flex-col justify-center pt-[2%] items-center">
                            <img src="/ass.svg" alt="" className="pt-7 h-[6rem] invert" />
                            <p className="text-gray-400 text-[0.9rem] mb-5 mt-2">No assignments finished yet!</p>
                        </Flex>
                    </Flex>
                }
            </Flex>

        </Flex>
    );
};

export default StudentAssignment;