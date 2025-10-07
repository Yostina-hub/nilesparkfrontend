import { ConfigProvider, Flex, Progress } from "antd";
import { RxLapTimer } from "react-icons/rx";
import { IoCalendarOutline } from "react-icons/io5";

const RecentlyCompleted = () => {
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
            <p className="text-[1.4rem] text-[#000]/70 font-semibold">Recently Completed</p>
            <Flex className="flex-col w-[100%] space-y-6 pl-3">
                {data?.map((item, index) =>
                    <Flex className="space-x-8  w-[100%] hover:shadow-xl hover:-translate-y-1 translation duration-150 ease-in-out rounded-xl px-4 py-2 items-center">
                        <Flex className="relative w-[50px] h-[50px]  items-center  justify-center">
                            <ConfigProvider
                                theme={{
                                    components: {
                                        Progress: {
                                            remainingColor: '',
                                        }
                                    }
                                }}>
                                < Progress
                                    type="circle"
                                    size={60}
                                    strokeColor={'#0BACFE'}
                                    strokeWidth={3}
                                    percent={item?.completion}
                                    showInfo={false}
                                    className=""
                                />
                            </ConfigProvider>
                            <Flex className="absolute inset-0 flex items-center justify-center bg-[url('./stu2.svg')] bg-contain rounded-full w-fit mx-auto">
                                <img src="/stu3.svg" alt="path" className={` w-[8rem] h-[8rem] mx-auto `} />
                            </Flex>
                        </Flex>
                        <Flex className="flex-col  space-y-1">
                            <p className="text-[#C3D800] font-semibold text-[0.76rem]">{item?.subject}</p>
                            <p className="font-semibold text-[0.9rem]">{item?.course}</p>
                            <p className="text-gray-500 font-semibold text-[0.76rem]">{item?.detail}</p>
                            <Flex className="space-x-10 items-center">
                                <Flex className="text-gray-400 items-center space-x-2 font-semibold text-[0.85rem]">
                                    <RxLapTimer />
                                    <p>{item?.time}</p>
                                </Flex>
                                <Flex className="text-gray-400 items-center space-x-2 font-semibold text-[0.85rem]">
                                    <IoCalendarOutline />
                                    <p>{item?.date}</p>
                                </Flex>
                            </Flex>
                        </Flex>
                    </Flex>
                )}
            </Flex>
        </Flex>
    );
};

export default RecentlyCompleted;