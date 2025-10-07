import { ConfigProvider, Flex, Progress } from "antd";
import { RxLapTimer } from "react-icons/rx";
import { IoCalendarOutline } from "react-icons/io5";

const MyCourses = () => {
    const data = [
        { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 50 },
        { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 0 },
        { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 100 },
        { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 20 },
        { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 70 },
        { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 90 },
        { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 10 }


    ]
    return (
        <Flex className="flex-col space-y-4 w-[100%] ">
            <Flex className="flex-col w-[100%] space-y-4 mt-5">
                {data?.map((item, index) =>
                    <Flex className="space-x-8 px-2  w-[100%] hover:shadow-xl hover:-translate-y-1 translation duration-150 ease-in-out rounded-xl py-2 items-start justify-between">
                        <Flex className="space-x-5 items-center">
                            <Flex className=" flex items-center justify-center p-[1px] bg-[url('./stu2.svg')] bg-contain rounded-full w-fit ">
                                <img src="/stu3.svg" alt="path" className={` w-[3rem] h-[3rem] mx-auto `} />
                            </Flex>
                            <Flex className="flex-col ">
                                <p className="text-[#C3D800] text-[0.95rem]">{item?.subject}</p>
                                <p className="font-semibold text-[0.9rem]">{item?.course}</p>
                            </Flex>
                        </Flex>
                        <Flex className="flex-col w-[8rem] font-medium text-gray-400 text-[0.85rem]">
                            <p>Completion</p>
                            <p className="text-black text-[0.76rem]">{item?.completion}%</p>
                            < Progress
                                type="line"
                                size={'100%'}
                                strokeColor={'#0BACFE'}
                                strokeWidth={2}
                                showInfo={false}
                                percent={item?.completion}
                                className="mt-[-0.6rem]"
                            />
                        </Flex>
                        <Flex className="flex-col w-[8rem] text-gray-400  font-semibold text-[0.85rem]">
                            <p>Average Last Score</p>
                            <p className="text-black text-[0.76rem]">{item?.completion}%</p>
                            < Progress
                                type="line"
                                size={'100%'}
                                strokeColor={'#0BACFE'}
                                strokeWidth={2}
                                showInfo={false}
                                percent={item?.completion}
                                className="mt-[-0.6rem]"
                            />
                        </Flex>
                        <Flex className="flex-col w-[5rem]  text-gray-400  font-semibold text-[0.85rem]">
                            <p>Time Spent</p>
                            <p className="text-black">{item?.time}</p>
                        </Flex>
                    </Flex>
                )}
            </Flex>
        </Flex>
    );
};

export default MyCourses;