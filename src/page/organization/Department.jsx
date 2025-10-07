import { ConfigProvider, Flex, Progress, Select } from "antd";
import { useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate, useParams } from "react-router-dom";

const Department = () => {
    const { id } = useParams();
    const item = ['Department Overview', 'All Classes', 'Students']
    const [department, setDepartment] = useState(item?.[0])
    const navigate = useNavigate();
    return (
        <Flex className="flex-col w-[100%] ml-[4rem] bg-[#F3F2EF] pt-3">
            <Flex className="pl-[1.5rem] items-center space-x-3">
                <Flex onClick={() => navigate(-1)} className="cursor-pointer bg-[#0BACFE] rounded-full p-1 text-white">
                    <IoIosArrowBack className="text-[1.7rem]" />
                </Flex>
                <Flex className="flex-col leading-[1.6rem] ">
                    <p className="roboto-semibold text-[#000]/70  text-[1.6rem]">{id}</p>
                    <p className="roboto-medium text-gray-500">Organization Dashboard</p>
                </Flex>
            </Flex>
            <div className={`z-10 mt-2 bg-white rounded-full h-[1px]  w-[100%] `} />
            <Flex className="flex-col relative w-[100%] pl-[1.5rem] pt-[0.5rem]  pb-[2rem] w-[100%]">
                <Flex className="z-20 space-x-6">
                    {item?.map((itm, index) =>
                        <Flex onClick={() => setDepartment(itm)} className={`flex-col space-y-1 justify-center items-center cursor-pointer ${itm === department ? '' : ''}`}>
                            <p className={`${itm === department && ' text-gray-700'} text-gray-400 roboto-normal text-[1.1rem]`}>{itm}</p>
                            <div className={`${itm === department && 'bg-[#004AB3] '}  rounded-full h-[3px] w-[6rem]`} />
                        </Flex>
                    )}
                </Flex>
                <div className={`z-10 top-[2.4rem]  bg-white rounded-full h-[1px] absolute w-[100%] ml-1`} />

                {department === 'Department Overview' &&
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
                        <Flex className="w-[100%] space-x-7 pt-5">
                            <Flex className="w-[50%] flex-col space-y-3">
                                <Flex className=" items-center  w-[100%] cursor-pointer bg-white items-start rounded-2xl shadow py-5 pr-12 pl-4 space-x-8">
                                    <Flex className="relative w-[90px] h-[90px]  items-center  justify-center">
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
                                                size={110}
                                                strokeColor={'#0BACFE'}
                                                strokeWidth={3}
                                                percent={27}
                                                showInfo={false}
                                                className=""
                                            />
                                        </ConfigProvider>
                                        <Flex className="absolute inset-0 flex items-center justify-center bg-[url('/stu2.svg')] bg-contain rounded-full w-fit mx-auto">
                                            <img src="/stu3.svg" alt="path" className={` w-[9rem] h-[9rem] mx-auto `} />
                                        </Flex>
                                    </Flex>
                                    <Flex className="flex-col w-[80%] space-y-1">
                                        <Flex className=" space-x-8 pt-2 pl-2 roboto-medium ">
                                            <Flex className="flex-col w-[7rem] leading-[1.2rem]">
                                                <Flex className="">
                                                    <p className="text-[0.8rem] text-gray-400 ">Average Score</p>
                                                </Flex>
                                                <p>29<span className="text-[0.86rem] text-gray-500 pl-[1px]">%</span></p>
                                            </Flex>
                                        </Flex>
                                        <div className={`z-10  bg-gray-300 rounded-full h-[1.3px]  w-[100%] `} />
                                        <Flex className=" space-x-8 pl-2 roboto-medium pt-2">
                                            <Flex className="w-[5rem] flex-col leading-[1.2rem]">
                                                <p className="text-[0.8rem] text-gray-400">Total Users</p>
                                                <p>64</p>
                                            </Flex>
                                            <Flex className="flex-col leading-[1.2rem]">
                                                <p className="text-[0.8rem] text-gray-400">Active Users</p>
                                                <p>27</p>
                                            </Flex>
                                        </Flex>
                                    </Flex>
                                </Flex>
                                <Flex>

                                </Flex>
                            </Flex>
                            <Flex className="w-[50%]">

                            </Flex>
                        </Flex>
                    </Flex>
                }
            </Flex>
        </Flex>
    );
};

export default Department;