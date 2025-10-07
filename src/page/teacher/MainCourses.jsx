import { ConfigProvider, Flex, Select } from "antd";
import { useState } from "react";
import { IoCalendarOutline } from "react-icons/io5";
import { RxLapTimer } from "react-icons/rx";
import { useNavigate } from "react-router-dom";

const MainCourses = () => {
    const item = ['Public', 'My Organization'];
    const [tab, setTab] = useState(item?.[0])
    const navigate = useNavigate()
    const handleNavigate = (item) => {
        navigate(`/courses/${item}`)
    }
    const data = [
        { subject: 'Mathematics', course: 'Geography GCSE: AQA', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 50 },
        { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 0 },
        { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 100 },
        { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 20 },
        { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 70 },
        { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 90 },
        { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 10 }


    ]
    return (
        <Flex className="flex-col w-[100%] ml-[4rem] bg-[#F3F2EF] pt-3">
            <p className="roboto-semibold text-[#000]/70 pl-[1.5rem] text-[1.6rem]">Courses</p>
            <div className={`z-10 mt-2 bg-white rounded-full h-[1px]  w-[100%] `} />
            <Flex className="flex-col relative w-[100%] pl-[1.5rem] pt-[0.5rem]  pb-[2rem] w-[100%]">
                <Flex className="z-20 space-x-6">
                    {item?.map((itm, index) =>
                        <Flex onClick={() => setTab(itm)} className={`flex-col space-y-1 justify-center items-center cursor-pointer ${itm === tab ? '' : ''}`}>
                            <p className={`${itm === tab && ' text-gray-800'} text-gray-400 roboto-medium text-[1.1rem]`}>{itm}</p>
                            <div className={`${itm === tab && 'bg-[#004AB3] '}  rounded-full h-[3px] w-[5rem]`} />
                        </Flex>
                    )}
                </Flex>
                <div className={`z-10 top-[2.4rem]  bg-white rounded-full h-[1px] absolute w-[100%] ml-1`} />
                {tab === 'Public' &&
                    <Flex className="space-y-3 flex-col w-[100%] min-h-[40.1rem] pt-[1rem]">
                        <Flex className="space-x-8">
                            <Flex className="items-center space-x-3">
                                <p className="roboto-medium  text-gray-400">Subject</p>
                                <ConfigProvider theme={{
                                    components: {
                                        Select: {
                                            borderRadius: '20px',
                                            colorBgContainer: 'white',
                                            activeBorderColor: '',
                                            hoverBorderColor: '',
                                            activeOutlineColor: 'white',
                                        }
                                    }
                                }}>
                                    <Select
                                        defaultValue="All"
                                        style={{ width: 200 }}
                                        // onChange={handleChange}
                                        options={[
                                            { value: 'jack', label: 'Jack' },
                                            { value: 'lucy', label: 'Lucy' },
                                            { value: 'Yiminghe', label: 'yiminghe' },
                                            { value: 'disabled', label: 'Disabled', disabled: true },
                                        ]}
                                    />
                                </ConfigProvider>
                            </Flex>
                            <Flex className="items-center space-x-3">
                                <p className="roboto-medium  text-gray-400">Level</p>
                                <ConfigProvider theme={{
                                    components: {
                                        Select: {
                                            borderRadius: '20px',
                                            colorBgContainer: 'white',
                                            activeBorderColor: '',
                                            hoverBorderColor: '',
                                            activeOutlineColor: 'white',
                                        }
                                    }
                                }}>
                                    <Select
                                        defaultValue="All"
                                        style={{ width: 200 }}
                                        // onChange={handleChange}
                                        options={[
                                            { value: 'jack', label: 'Jack' },
                                            { value: 'lucy', label: 'Lucy' },
                                            { value: 'Yiminghe', label: 'yiminghe' },
                                            { value: 'disabled', label: 'Disabled', disabled: true },
                                        ]}
                                    />
                                </ConfigProvider>
                            </Flex>
                        </Flex>
                        <Flex className="grid grid-cols-3 gap-6 w-[97%]">
                            {data?.map((item, index) =>
                                <Flex onClick={() => handleNavigate(item?.course)} className="cursor-pointer space-x-3 bg-white w-[100%] hover:shadow-xl hover:-translate-y-1 translation duration-150 ease-in-out rounded-xl px-4 py-3 items-center">
                                    <Flex className="relative w-[50px] h-[50px]  items-center  justify-center">
                                        <Flex className="absolute inset-0 flex items-center justify-center bg-[url('/stu2.svg')] bg-contain rounded-full w-fit mx-auto">
                                            <img src="/stu3.svg" alt="path" className={` w-[8rem] h-[8rem] mx-auto `} />
                                        </Flex>
                                    </Flex>
                                    <Flex className="flex-col  space-y-1">
                                        <p className="font-semibold text-[0.9rem]">{item?.course}</p>
                                    </Flex>
                                </Flex>
                            )}
                        </Flex>
                    </Flex>
                }
            </Flex>
        </Flex>
    );
};

export default MainCourses;