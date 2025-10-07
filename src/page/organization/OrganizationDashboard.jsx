import { ConfigProvider, Flex, Select } from "antd";
import { useState } from "react";
import { HiDatabase } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

const OrganizationDashboard = () => {
    const item = ['Overview', 'Students']
    const [org, setOrg] = useState(item?.[0])
    const navigate = useNavigate();
    return (
        <Flex className="flex-col w-[100%] ml-[4rem] bg-[#F3F2EF] pt-3 ">
            <p className="font-semibold text-[#000]/70 pl-[1.5rem] text-[1.6rem]">Organization Dashboard</p>
            <div className={`z-10 mt-2 bg-white rounded-full h-[1px]  w-[100%] `} />
            <Flex className="flex-col relative w-[100%] pl-[1.5rem] pt-[0.5rem]  pb-[2rem] w-[100%]">
                <Flex className="z-20 space-x-6">
                    {item?.map((itm, index) =>
                        <Flex onClick={() => setOrg(itm)} className={`flex-col space-y-1 justify-center items-center cursor-pointer ${itm === org ? '' : ''}`}>
                            <p className={`${itm === org && ' text-gray-500'} text-gray-400 roboto-semibold text-[1.1rem]`}>{itm}</p>
                            <div className={`${itm === org && 'bg-[#004AB3] '}  rounded-full h-[3px] w-[5rem]`} />
                        </Flex>
                    )}
                </Flex>
                <div className={`z-10 top-[2.4rem]  bg-white rounded-full h-[1px] absolute w-[100%] ml-1`} />
                {org === 'Overview' &&
                    <Flex className=" flex-col h-[50rem] w-[100%] ">
                        <Flex className="space-x-3 items-center py-1">
                            <Flex className="items-center">
                                <p className="roboto-semibold text-[0.9rem] text-gray-400">Academic Year: </p>
                                <ConfigProvider theme={{
                                    components: {
                                        Select: {
                                            borderRadius: '',
                                            colorBgContainer: '',
                                            activeOutlineColor: '',
                                            colorBorder: '#F3F2EF',
                                            activeBorderColor: '#F3F2EF',
                                            hoverBorderColor: '#F3F2EF'
                                        }
                                    }
                                }}>
                                    <Select
                                        defaultValue="2023/24"
                                        style={{ width: 100 }}
                                        size="small"
                                        // onChange={handleChange}
                                        options={[
                                            { value: '2024/25', label: '2024/25' },
                                            { value: '2023/24', label: '2023/24' },
                                            { value: '2022/23', label: '2022/23' },
                                            { value: '2021/22', label: '2021/22' },
                                        ]}
                                        className="roboto-semibold"
                                    />
                                </ConfigProvider>
                            </Flex>
                            <div className={`z-10 bg-white  h-[1.6rem]  w-[2px] `} />
                            <Flex className="items-center ">
                                <p className="roboto-semibold text-[0.9rem] text-gray-400">Time: </p>
                                <ConfigProvider theme={{
                                    components: {
                                        Select: {
                                            borderRadius: '',
                                            colorBgContainer: '',
                                            activeOutlineColor: '',
                                            colorBorder: '#F3F2EF',
                                            activeBorderColor: '#F3F2EF',
                                            hoverBorderColor: '#F3F2EF'
                                        }
                                    }
                                }}>
                                    <Select
                                        defaultValue="Current academic year"
                                        style={{ width: 180 }}
                                        size="small"
                                        className="roboto-semibold"
                                        // onChange={handleChange}
                                        options={[
                                            { value: 'Previous 7 Days', label: 'Previous 7 Days' },
                                            { value: 'Previous 28 Days', label: 'Previous 28 Days' },
                                            { value: 'Current academic year', label: 'Current academic year' }
                                        ]}
                                    />
                                </ConfigProvider>
                            </Flex>
                        </Flex>
                        <div className={`z-10  bg-white rounded-full h-[1.3px]  w-[100%] `} />
                        <Flex className="flex-col space-y-6 pt-3 w-[100%]">
                            <p className="text-[1.2rem] roboto-semibold text-gray-500">Departments</p>
                            <Flex className="space-x-7">
                                <Flex onClick={() => navigate('/department/English')} className="hover:-translate-y-2 transition duration-300 ease-in-out cursor-pointer bg-white items-start rounded-2xl shadow py-3 pr-12 pl-4 space-x-5">
                                    <Flex className=" flex items-center justify-center p-[1px] bg-[url('./stu2.svg')] bg-contain rounded-full w-fit ">
                                        <img src="/stu3.svg" alt="path" className={` w-[5rem] h-[5rem] mx-auto `} />
                                    </Flex>
                                    <Flex className="flex-col">
                                        <p className="roboto-semibold text-[1.2rem] text-gray-800">English</p>
                                        <Flex className=" space-x-8 pt-2 roboto-medium ">
                                            <Flex className="flex-col w-[7rem] leading-[1rem]">
                                                <Flex className="">
                                                    <p className="text-[0.8rem] text-gray-400 ">Average Score</p>
                                                </Flex>
                                                <p>29<span className="text-[0.86rem]">%</span></p>
                                            </Flex>
                                            <Flex className="flex-col leading-[1rem]">
                                                <p className="text-[0.8rem] text-gray-400">Questions Answered</p>
                                                <p>2743</p>
                                            </Flex>
                                        </Flex>
                                        <Flex className=" space-x-8 roboto-medium pt-2">
                                            <Flex className="w-[7rem] flex-col leading-[1rem]">
                                                <p className="text-[0.8rem] text-gray-400">Total Time Spent</p>
                                                <p>1<span className="text-[0.9rem] text-gray-500">d</span> 5 <span className="text-[0.9rem] text-gray-500">h</span></p>
                                            </Flex>
                                            <Flex className="flex-col leading-[1rem]">
                                                <p className="text-[0.8rem] text-gray-400">Total Nuggets</p>
                                                <p>2743</p>
                                            </Flex>
                                        </Flex>
                                    </Flex>
                                </Flex>
                                <Flex onClick={() => navigate('/department/Mathematics')} className="hover:-translate-y-2 transition duration-300 ease-in-out cursor-pointer bg-white items-start rounded-2xl shadow py-3 pr-12 pl-4 space-x-5">
                                    <Flex className=" flex items-center justify-center p-[1px] bg-[url('./stu2.svg')] bg-contain rounded-full w-fit ">
                                        <img src="/stu3.svg" alt="path" className={` w-[5rem] h-[5rem] mx-auto `} />
                                    </Flex>
                                    <Flex className="flex-col">
                                        <p className="roboto-semibold text-[1.2rem] text-gray-800">Mathematics</p>
                                        <Flex className=" space-x-8 pt-2 roboto-medium ">
                                            <Flex className="flex-col w-[7rem] leading-[1rem]">
                                                <Flex className="">
                                                    <p className="text-[0.8rem] text-gray-400 ">Average Score</p>
                                                </Flex>
                                                <p>29<span className="text-[0.86rem]">%</span></p>
                                            </Flex>
                                            <Flex className="flex-col leading-[1rem]">
                                                <p className="text-[0.8rem] text-gray-400">Questions Answered</p>
                                                <p>2743</p>
                                            </Flex>
                                        </Flex>
                                        <Flex className=" space-x-8 roboto-medium pt-2">
                                            <Flex className="w-[7rem] flex-col leading-[1rem]">
                                                <p className="text-[0.8rem] text-gray-400">Total Time Spent</p>
                                                <p>1<span className="text-[0.9rem] text-gray-500">d</span> 5 <span className="text-[0.9rem] text-gray-500">h</span></p>
                                            </Flex>
                                            <Flex className="flex-col leading-[1rem]">
                                                <p className="text-[0.8rem] text-gray-400">Total Nuggets</p>
                                                <p>2743</p>
                                            </Flex>
                                        </Flex>
                                    </Flex>
                                </Flex>
                                <Flex onClick={() => navigate('/department/Physics')} className="hover:-translate-y-2 transition duration-300 ease-in-out cursor-pointer bg-white items-start rounded-2xl shadow py-3 pr-12 pl-4 space-x-5">
                                    <Flex className=" flex items-center justify-center p-[1px] bg-[url('./stu2.svg')] bg-contain rounded-full w-fit ">
                                        <img src="/stu3.svg" alt="path" className={` w-[5rem] h-[5rem] mx-auto `} />
                                    </Flex>
                                    <Flex className="flex-col">
                                        <p className="roboto-semibold text-[1.2rem] text-gray-800">Physics</p>
                                        <Flex className=" space-x-8 pt-2 roboto-medium ">
                                            <Flex className="flex-col w-[7rem] leading-[1rem]">
                                                <Flex className="">
                                                    <p className="text-[0.8rem] text-gray-400 ">Average Score</p>
                                                </Flex>
                                                <p>29<span className="text-[0.86rem]">%</span></p>
                                            </Flex>
                                            <Flex className="flex-col leading-[1rem]">
                                                <p className="text-[0.8rem] text-gray-400">Questions Answered</p>
                                                <p>2743</p>
                                            </Flex>
                                        </Flex>
                                        <Flex className=" space-x-8 roboto-medium pt-2">
                                            <Flex className="w-[7rem] flex-col leading-[1rem]">
                                                <p className="text-[0.8rem] text-gray-400">Total Time Spent</p>
                                                <p>1<span className="text-[0.9rem] text-gray-500">d</span> 5 <span className="text-[0.9rem] text-gray-500">h</span></p>
                                            </Flex>
                                            <Flex className="flex-col leading-[1rem]">
                                                <p className="text-[0.8rem] text-gray-400">Total Nuggets</p>
                                                <p>2743</p>
                                            </Flex>
                                        </Flex>
                                    </Flex>
                                </Flex>
                            </Flex>
                            <div className={`z-10 mt-2 bg-white rounded-full h-[1px]  w-[100%] `} />
                            <Flex className="justify-between w-[97%] ">
                                <p className="text-[1.2rem] roboto-semibold text-gray-500">All Subjects</p>
                                <Flex className="space-x-3 items-center">
                                    <p className="roboto-medium text-gray-400">Sort By </p>
                                    <ConfigProvider theme={{
                                        components: {
                                            Select: {
                                                borderRadius: 20,
                                                colorBgContainer: 'white',
                                                activeOutlineColor: '',
                                                activeBorderColor: 'white',
                                                hoverBorderColor: 'white'
                                            }
                                        }
                                    }}>
                                        <Select
                                            defaultValue="A to Z"
                                            style={{ width: 200 }}
                                            className="roboto-semibold"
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
                            <Flex className=" grid grid-cols-3 gap-5 w-[97%]">
                                <Flex className="flex-col py-2 px-6 rounded-xl shadow bg-white">
                                    <p className="roboto-semibold text-[1.1rem]">Physics</p>
                                    <Flex className="space-x-7 pt-2 w-[100%] ">
                                        <Flex className="flex-col roboto-medium">
                                            <Flex>
                                                <HiDatabase />
                                                <p className="text-[0.85rem] text-gray-500">Average Score</p>
                                            </Flex>
                                            <p>21%</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Questions Answered</p>
                                            <p>83</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Total Time Spent</p>
                                            <p>54<span className="text-[0.85rem] text-gray-500">min</span> 31<span className="text-[0.85rem] text-gray-500">sec</span></p>
                                        </Flex>
                                    </Flex>
                                </Flex>
                                <Flex className="flex-col py-2 px-6 rounded-xl shadow bg-white">
                                    <p className="roboto-semibold text-[1.1rem]">Mathematics</p>
                                    <Flex className="space-x-7 pt-2 w-[100%] ">
                                        <Flex className="flex-col roboto-medium">
                                            <Flex>
                                                <HiDatabase />
                                                <p className="text-[0.85rem] text-gray-500">Average Score</p>
                                            </Flex>
                                            <p>21%</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Questions Answered</p>
                                            <p>83</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Total Time Spent</p>
                                            <p>54<span className="text-[0.85rem] text-gray-500">min</span> 31<span className="text-[0.85rem] text-gray-500">sec</span></p>
                                        </Flex>
                                    </Flex>
                                </Flex>
                                <Flex className="flex-col py-2 px-6 rounded-xl shadow bg-white">
                                    <p className="roboto-semibold text-[1.1rem]">English</p>
                                    <Flex className="space-x-7 pt-2 w-[100%] ">
                                        <Flex className="flex-col roboto-medium">
                                            <Flex>
                                                <HiDatabase />
                                                <p className="text-[0.85rem] text-gray-500">Average Score</p>
                                            </Flex>
                                            <p>21%</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Questions Answered</p>
                                            <p>83</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Total Time Spent</p>
                                            <p>54<span className="text-[0.85rem] text-gray-500">min</span> 31<span className="text-[0.85rem] text-gray-500">sec</span></p>
                                        </Flex>
                                    </Flex>
                                </Flex>
                                <Flex className="flex-col py-2 px-6 rounded-xl shadow bg-white">
                                    <p className="roboto-semibold text-[1.1rem]">Arabic</p>
                                    <Flex className="space-x-7 pt-2 w-[100%] ">
                                        <Flex className="flex-col roboto-medium">
                                            <Flex>
                                                <HiDatabase />
                                                <p className="text-[0.85rem] text-gray-500">Average Score</p>
                                            </Flex>
                                            <p>21%</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Questions Answered</p>
                                            <p>83</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Total Time Spent</p>
                                            <p>54<span className="text-[0.85rem] text-gray-500">min</span> 31<span className="text-[0.85rem] text-gray-500">sec</span></p>
                                        </Flex>
                                    </Flex>
                                </Flex>
                                <Flex className="flex-col py-2 px-6 rounded-xl shadow bg-white">
                                    <p className="roboto-semibold text-[1.1rem]">Science</p>
                                    <Flex className="space-x-7 pt-2 w-[100%] ">
                                        <Flex className="flex-col roboto-medium">
                                            <Flex>
                                                <HiDatabase />
                                                <p className="text-[0.85rem] text-gray-500">Average Score</p>
                                            </Flex>
                                            <p>21%</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Questions Answered</p>
                                            <p>83</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Total Time Spent</p>
                                            <p>54<span className="text-[0.85rem] text-gray-500">min</span> 31<span className="text-[0.85rem] text-gray-500">sec</span></p>
                                        </Flex>
                                    </Flex>
                                </Flex>
                                <Flex className="flex-col py-2 px-6 rounded-xl shadow bg-white">
                                    <p className="roboto-semibold text-[1.1rem]">Amharic</p>
                                    <Flex className="space-x-7 pt-2 w-[100%] ">
                                        <Flex className="flex-col roboto-medium">
                                            <Flex>
                                                <HiDatabase />
                                                <p className="text-[0.85rem] text-gray-500">Average Score</p>
                                            </Flex>
                                            <p>21%</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Questions Answered</p>
                                            <p>83</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Total Time Spent</p>
                                            <p>54<span className="text-[0.85rem] text-gray-500">min</span> 31<span className="text-[0.85rem] text-gray-500">sec</span></p>
                                        </Flex>
                                    </Flex>
                                </Flex>
                                <Flex className="flex-col py-2 px-6 rounded-xl shadow bg-white">
                                    <p className="roboto-semibold text-[1.1rem]">Physics</p>
                                    <Flex className="space-x-7 pt-2 w-[100%] ">
                                        <Flex className="flex-col roboto-medium">
                                            <Flex>
                                                <HiDatabase />
                                                <p className="text-[0.85rem] text-gray-500">Average Score</p>
                                            </Flex>
                                            <p>21%</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Questions Answered</p>
                                            <p>83</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Total Time Spent</p>
                                            <p>54<span className="text-[0.85rem] text-gray-500">min</span> 31<span className="text-[0.85rem] text-gray-500">sec</span></p>
                                        </Flex>
                                    </Flex>
                                </Flex>
                                <Flex className="flex-col py-2 px-6 rounded-xl shadow bg-white">
                                    <p className="roboto-semibold text-[1.1rem]">Mathematics</p>
                                    <Flex className="space-x-7 pt-2 w-[100%] ">
                                        <Flex className="flex-col roboto-medium">
                                            <Flex>
                                                <HiDatabase />
                                                <p className="text-[0.85rem] text-gray-500">Average Score</p>
                                            </Flex>
                                            <p>21%</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Questions Answered</p>
                                            <p>83</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Total Time Spent</p>
                                            <p>54<span className="text-[0.85rem] text-gray-500">min</span> 31<span className="text-[0.85rem] text-gray-500">sec</span></p>
                                        </Flex>
                                    </Flex>
                                </Flex>
                                <Flex className="flex-col py-2 px-6 rounded-xl shadow bg-white">
                                    <p className="roboto-semibold text-[1.1rem]">English</p>
                                    <Flex className="space-x-7 pt-2 w-[100%] ">
                                        <Flex className="flex-col roboto-medium">
                                            <Flex>
                                                <HiDatabase />
                                                <p className="text-[0.85rem] text-gray-500">Average Score</p>
                                            </Flex>
                                            <p>21%</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Questions Answered</p>
                                            <p>83</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Total Time Spent</p>
                                            <p>54<span className="text-[0.85rem] text-gray-500">min</span> 31<span className="text-[0.85rem] text-gray-500">sec</span></p>
                                        </Flex>
                                    </Flex>
                                </Flex>
                                <Flex className="flex-col py-2 px-6 rounded-xl shadow bg-white">
                                    <p className="roboto-semibold text-[1.1rem]">Arabic</p>
                                    <Flex className="space-x-7 pt-2 w-[100%] ">
                                        <Flex className="flex-col roboto-medium">
                                            <Flex>
                                                <HiDatabase />
                                                <p className="text-[0.85rem] text-gray-500">Average Score</p>
                                            </Flex>
                                            <p>21%</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Questions Answered</p>
                                            <p>83</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Total Time Spent</p>
                                            <p>54<span className="text-[0.85rem] text-gray-500">min</span> 31<span className="text-[0.85rem] text-gray-500">sec</span></p>
                                        </Flex>
                                    </Flex>
                                </Flex>
                                <Flex className="flex-col py-2 px-6 rounded-xl shadow bg-white">
                                    <p className="roboto-semibold text-[1.1rem]">Science</p>
                                    <Flex className="space-x-7 pt-2 w-[100%] ">
                                        <Flex className="flex-col roboto-medium">
                                            <Flex>
                                                <HiDatabase />
                                                <p className="text-[0.85rem] text-gray-500">Average Score</p>
                                            </Flex>
                                            <p>21%</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Questions Answered</p>
                                            <p>83</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Total Time Spent</p>
                                            <p>54<span className="text-[0.85rem] text-gray-500">min</span> 31<span className="text-[0.85rem] text-gray-500">sec</span></p>
                                        </Flex>
                                    </Flex>
                                </Flex>
                                <Flex className="flex-col py-2 px-6 rounded-xl shadow bg-white">
                                    <p className="roboto-semibold text-[1.1rem]">Amharic</p>
                                    <Flex className="space-x-7 pt-2 w-[100%] ">
                                        <Flex className="flex-col roboto-medium">
                                            <Flex>
                                                <HiDatabase />
                                                <p className="text-[0.85rem] text-gray-500">Average Score</p>
                                            </Flex>
                                            <p>21%</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Questions Answered</p>
                                            <p>83</p>
                                        </Flex>
                                        <Flex className="flex-col roboto-medium">
                                            <p className="text-[0.85rem] text-gray-500">Total Time Spent</p>
                                            <p>54<span className="text-[0.85rem] text-gray-500">min</span> 31<span className="text-[0.85rem] text-gray-500">sec</span></p>
                                        </Flex>
                                    </Flex>
                                </Flex>
                            </Flex>
                        </Flex>
                    </Flex>
                }
            </Flex>
        </Flex>
    );
};

export default OrganizationDashboard;