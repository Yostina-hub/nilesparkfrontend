import { ConfigProvider, Flex, Input, Segmented, Select } from "antd";
import { useState } from "react";
import RecentlyCompleted from "../../components/student/RecentlyCompleted";
import MyCourses from "../../components/student/MyCourses";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { IoMdArrowDropdown } from "react-icons/io";
import { GrPowerReset } from "react-icons/gr";
import { RiTimerLine } from "react-icons/ri";
import { BarChart } from '@mui/x-charts/BarChart';
import { IoMdSearch } from "react-icons/io";
import Assignments from "../parent/Assignments";

const dataset = [
    {
        london: 59,
        paris: 57,
        newYork: 86,
        seoul: 21,
        month: 'Jan',
    },
    {
        london: 50,
        paris: 52,
        newYork: 78,
        seoul: 28,
        month: 'Feb',
    },
    {
        london: 47,
        paris: 53,
        newYork: 106,
        seoul: 41,
        month: 'Mar',
    },
    {
        london: 54,
        paris: 56,
        newYork: 92,
        seoul: 73,
        month: 'Apr',
    },
    {
        london: 57,
        paris: 69,
        newYork: 92,
        seoul: 99,
        month: 'May',
    },
    {
        london: 60,
        paris: 63,
        newYork: 103,
        seoul: 144,
        month: 'June',
    },
    {
        london: 59,
        paris: 60,
        newYork: 105,
        seoul: 319,
        month: 'July',
    },
    {
        london: 65,
        paris: 60,
        newYork: 106,
        seoul: 249,
        month: 'Aug',
    },
    {
        london: 51,
        paris: 51,
        newYork: 95,
        seoul: 131,
        month: 'Sept',
    },
    {
        london: 60,
        paris: 65,
        newYork: 97,
        seoul: 55,
        month: 'Oct',
    },
    {
        london: 67,
        paris: 64,
        newYork: 76,
        seoul: 48,
        month: 'Nov',
    },
    {
        london: 61,
        paris: 70,
        newYork: 103,
        seoul: 25,
        month: 'Dec',
    },
];

function valueFormatter(value) {
    return `${value}mm`;
}
const chartSetting = {
    yAxis: [
        {
            label: 'rainfall (mm)',
            width: 40,
        },
    ],
    height: 250,
};

const ParentDasboard = () => {
    const item = ['Overview', 'Courses', 'Assignments']
    const [dash, setDash] = useState(item?.[0])
    const [childrens, setChildrens] = useState(false);
    return (
        <Flex className="flex-col w-[100%] ml-[4rem] bg-[#F3F2EF] pt-3">
            <p className="font-semibold text-[#000]/70 pl-[1.5rem] text-[1.6rem]">My Dashboard</p>
            <div className={`z-10 mt-2 bg-white rounded-full h-[1px]  w-[100%] `} />
            {childrens ?
                <Flex className="flex-col relative w-[100%] pl-[1.5rem] pt-[0.5rem]  pb-[2rem] w-[100%]">
                    <Flex className="z-20 space-x-6">
                        {item?.map((itm, index) =>
                            <Flex onClick={() => setDash(itm)} className={`flex-col space-y-1 justify-center items-center cursor-pointer ${itm === dash ? '' : ''}`}>
                                <p className={`${itm === dash && ' text-gray-500'} text-gray-400 roboto-semibold text-[1.1rem]`}>{itm}</p>
                                <div className={`${itm === dash && 'bg-[#004AB3] '}  rounded-full h-[3px] w-[5rem]`} />
                            </Flex>
                        )}
                    </Flex>
                    <div className={`z-10 top-[2.4rem]  bg-white rounded-full h-[1px] absolute w-[100%] ml-1`} />
                    {dash === 'Overview' &&
                        <Flex className="w-[100%] min-h-[40.1rem] pt-[2rem]">
                            <Flex className=" w-[99%] space-x-5 ">
                                <Flex className="w-[60%] space-y-5 flex-col">
                                    <Flex className="flex-col bg-[#FFFFFF] space-y-2 w-[100%] text-[#000]/70 rounded-2xl py-6 shadow-md px-6">
                                        <p className="text-[1.5rem] roboto-semibold ">Hey, Student</p>
                                        <p className="text-[0.8rem] roboto-semibold">When you're revising, it's better to mix up. Complete a nugget, then choose another subject and see how well you can learn.</p>
                                    </Flex>
                                    <Flex className="flex-col bg-[#FFFFFF] w-[100%] rounded-2xl p-5 shadow-md">
                                        <Flex className="flex-col p-3 space-y-4 bg-[#ffffff] w-[100%] min-h-[20rem] rounded-2xl">
                                            <p className="text-[1.3rem] roboto-semibold text-black/70">My Learning Activity</p>
                                            <Flex className="space-x-5 items-center">
                                                <ConfigProvider theme={{
                                                    components: {
                                                        Segmented: {
                                                            borderRadius: '20px',
                                                            itemSelectedBg: '#0BACFE',
                                                            itemColor: '#8B959F',
                                                            itemSelectedColor: 'white',
                                                            controlPaddingHorizontal: 18,
                                                            borderRadiusSM: 15
                                                        },
                                                        Select: {
                                                            borderRadius: '20px',
                                                            colorBgContainer: '#F4F4F4',
                                                            colorBorder: '#F4F4F4',

                                                        }
                                                    }
                                                }}>
                                                    <Segmented
                                                        options={['Week', 'Month', 'Year']}
                                                        defaultValue="Month"
                                                        onChange={(value) => {
                                                            console.log(value);
                                                        }}
                                                    />
                                                    <Select
                                                        defaultValue="September 2025"
                                                        style={{ width: 160 }}
                                                        // onChange={handleChange}
                                                        options={[
                                                            { value: 'jack', label: 'Jack' },
                                                            { value: 'lucy', label: 'Lucy' },
                                                            { value: 'Yiminghe', label: 'yiminghe' },
                                                            { value: 'disabled', label: 'Disabled', disabled: true },
                                                        ]}
                                                    />
                                                </ConfigProvider>
                                                <Flex className="space-x-2">
                                                    <Flex className="text-gray-500 bg-[#F4F4F4] rounded-full p-1">
                                                        <IoIosArrowBack className="text-[1.5rem] " />
                                                    </Flex>
                                                    <Flex className="text-gray-300 bg-[#F4F4F4]/60 rounded-full p-1">
                                                        <IoIosArrowForward className="text-[1.5rem] " />
                                                    </Flex>
                                                </Flex>
                                            </Flex>
                                            <Flex className="w-[100%] space-x-5 justify-between">
                                                <Flex className="space-x-3 text-white p-4 items-center bg-[#0BACFE] w-[50%] h-[4.5rem] rounded-2xl">
                                                    <GrPowerReset className="text-[2rem] " />
                                                    <Flex className="flex-col leading-[1.2rem]">
                                                        <p className=" text-[1.3rem]  roboto-semibold">0</p>
                                                        <p className=" text-[0.8rem] roboto-medium">Nuggets Completed</p>
                                                    </Flex>
                                                </Flex>
                                                <Flex className="space-x-3 items-center hover:text-[#0BACFE] text-gray-500  p-4 bg-[#F4F4F4] w-[50%] h-[4.5rem] rounded-2xl">
                                                    <RiTimerLine className="text-[2rem] " />
                                                    <Flex className="flex-col leading-[1.2rem]">
                                                        <p className="text-[1.3rem] roboto-semibold">0<span className="text-[1rem]">s</span></p>
                                                        <p className=" text-[0.8rem] roboto-medium">Time Spent Studying</p>
                                                    </Flex>
                                                </Flex>
                                            </Flex>
                                            <Flex>
                                                <BarChart
                                                    dataset={dataset}
                                                    xAxis={[{ dataKey: 'month' }]}
                                                    series={[
                                                        { dataKey: 'london', label: 'London', bar: { barWidth: 10 }, color: '#0BACFE', valueFormatter },
                                                    ]}
                                                    {...chartSetting}
                                                />
                                            </Flex>
                                        </Flex>
                                    </Flex>
                                    <Flex className="flex-col bg-[#FFFFFF] w-[100%] rounded-2xl p-5 shadow-md">
                                        <p className="text-[1.2rem] font-semibold text-[#000]/70">My Courses</p>
                                        <MyCourses />
                                    </Flex>
                                </Flex>
                                <Flex className="w-[40%]">
                                    <Flex className="bg-[#FFFFFF] w-[100%] rounded-2xl p-4">
                                        <RecentlyCompleted />
                                    </Flex>
                                </Flex>
                            </Flex>
                        </Flex>
                    }
                    {dash === 'Courses' &&
                        <Flex className="space-x-5 w-[100%] mt-6">
                            <Flex className="w-[50%] flex-col space-y-5">
                                <Flex className="flex-col items-center justify-end bg-[#ffffff] w-[100%] h-[20rem] rounded-2xl">
                                    <img src="/user.png" alt="" className="rounded-full h-[6rem]" />
                                    <p className="roboto-normal mt-4 text-[1.4rem]">Student student17962@century</p>
                                    <div className={`z-10 mt-2 mt-8 bg-gray-100 rounded-full h-[1px]  w-[100%] `} />
                                    <Flex className="w-[100%] justify-between px-2 text-[#0BACFE] h-[2.5rem] items-center">
                                        <IoIosArrowBack className="text-[1.2rem]" />
                                        <Flex className="space-x-1 items-center">
                                            <p className="font-semibold">About Nilespark: Student</p>
                                            <IoMdArrowDropdown className="text-[1.2rem]" />
                                        </Flex>
                                        <IoIosArrowForward className="text-[1.2rem]" />
                                    </Flex>
                                </Flex>
                                <Flex className="w-[100%] space-x-5 justify-between">
                                    <Flex className="flex-col items-center p-2 justify-center bg-[#ffffff] w-[50%] h-[4.5rem] rounded-2xl">
                                        <p className="text-[#0BACFE] text-[1.8rem]">0</p>
                                        <p className="text-gray-500 text-[0.8rem]">NUGGETS COMPLETED</p>
                                    </Flex>
                                    <Flex className="flex-col items-center p-2 justify-center bg-[#ffffff] w-[50%] h-[4.5rem] rounded-2xl">
                                        <p className="text-[#FF6C02] text-[1.8rem]">0<span className="text-[0.9rem]">%</span></p>
                                        <p className="text-gray-500 text-[0.8rem]">AVERAGE LAST SCORE</p>
                                    </Flex>
                                </Flex>
                                <Flex className="flex-col p-3 bg-[#ffffff] w-[100%] min-h-[3rem] rounded-2xl">
                                    <p className="text-[1.3rem] roboto-semibold text-black/70">Strengths</p>
                                    <p className="text-[0.9rem] text-gray-400 mt-3 roboto-medium">Sorry, we don't have enough information for this yet</p>
                                </Flex>
                                <Flex className="flex-col p-3 bg-[#ffffff] w-[100%] min-h-[3rem] rounded-2xl">
                                    <p className="text-[1.3rem] roboto-semibold text-black/70">Areas for Improvement</p>
                                    <p className="text-[0.9rem] text-gray-400 mt-3 roboto-medium">Sorry, we don't have enough information for this yet</p>
                                </Flex>
                                <Flex className="flex-col p-3 bg-[#ffffff] w-[100%] min-h-[3rem] rounded-2xl">
                                    <p className="text-[1.3rem] roboto-semibold text-black/70">Focus on to Improve</p>
                                    <p className="text-[0.9rem] text-gray-400 mt-3 roboto-medium">Sorry, we don't have enough information for this yet</p>
                                </Flex>
                                <Flex className="flex-col p-3 bg-[#ffffff] w-[100%] min-h-[3rem] rounded-2xl">
                                    <p className="text-[1.3rem] roboto-semibold text-black/70">Stretch With</p>
                                    <p className="text-[0.9rem] text-gray-400 mt-3 roboto-medium">Sorry, we don't have enough information for this yet</p>
                                </Flex>
                            </Flex>
                            <Flex className="flex-col w-[47%] space-y-5">
                                <Flex className="flex-col p-3 space-y-4 bg-[#ffffff] w-[100%] min-h-[20rem] rounded-2xl">
                                    <p className="text-[1.3rem] roboto-semibold text-black/70">My Learning Activity</p>
                                    <Flex className="space-x-5 items-center">
                                        <ConfigProvider theme={{
                                            components: {
                                                Segmented: {
                                                    borderRadius: '20px',
                                                    itemSelectedBg: '#0BACFE',
                                                    itemColor: '#8B959F',
                                                    itemSelectedColor: 'white',
                                                    controlPaddingHorizontal: 18,
                                                    borderRadiusSM: 15
                                                },
                                                Select: {
                                                    borderRadius: '20px',
                                                    colorBgContainer: '#F4F4F4',
                                                    colorBorder: '#F4F4F4',

                                                }
                                            }
                                        }}>
                                            <Segmented
                                                options={['Week', 'Month', 'Year']}
                                                defaultValue="Month"
                                                onChange={(value) => {
                                                    console.log(value);
                                                }}
                                            />
                                            <Select
                                                defaultValue="September 2025"
                                                style={{ width: 160 }}
                                                // onChange={handleChange}
                                                options={[
                                                    { value: 'jack', label: 'Jack' },
                                                    { value: 'lucy', label: 'Lucy' },
                                                    { value: 'Yiminghe', label: 'yiminghe' },
                                                    { value: 'disabled', label: 'Disabled', disabled: true },
                                                ]}
                                            />
                                        </ConfigProvider>
                                        <Flex className="space-x-2">
                                            <Flex className="text-gray-500 bg-[#F4F4F4] rounded-full p-1">
                                                <IoIosArrowBack className="text-[1.5rem] " />
                                            </Flex>
                                            <Flex className="text-gray-300 bg-[#F4F4F4]/60 rounded-full p-1">
                                                <IoIosArrowForward className="text-[1.5rem] " />
                                            </Flex>
                                        </Flex>
                                    </Flex>
                                    <Flex className="w-[100%] space-x-5 justify-between">
                                        <Flex className="space-x-3 text-white p-4 items-center bg-[#0BACFE] w-[50%] h-[4.5rem] rounded-2xl">
                                            <GrPowerReset className="text-[2rem] " />
                                            <Flex className="flex-col leading-[1.2rem]">
                                                <p className=" text-[1.3rem]  roboto-semibold">0</p>
                                                <p className=" text-[0.8rem] roboto-medium">Nuggets Completed</p>
                                            </Flex>
                                        </Flex>
                                        <Flex className="space-x-3 items-center hover:text-[#0BACFE] text-gray-500  p-4 bg-[#F4F4F4] w-[50%] h-[4.5rem] rounded-2xl">
                                            <RiTimerLine className="text-[2rem] " />
                                            <Flex className="flex-col leading-[1.2rem]">
                                                <p className="text-[1.3rem] roboto-semibold">0<span className="text-[1rem]">s</span></p>
                                                <p className=" text-[0.8rem] roboto-medium">Time Spent Studying</p>
                                            </Flex>
                                        </Flex>
                                    </Flex>
                                    <Flex>
                                        <BarChart
                                            dataset={dataset}
                                            xAxis={[{ dataKey: 'month' }]}
                                            series={[
                                                { dataKey: 'london', barSize: 10, label: 'London', color: '#0BACFE', valueFormatter },
                                            ]}
                                            {...chartSetting}
                                        />
                                    </Flex>
                                </Flex>
                                <Flex className="flex-col w-[100%] space-y-5">
                                    <Flex className="flex-col p-3 space-y-4 bg-[#ffffff] w-[100%] min-h-[20rem] rounded-2xl">
                                        <Flex className="w-[100%] justify-between">
                                            <p className="text-[1.3rem] roboto-semibold text-black/70">Tracker</p>
                                            <ConfigProvider theme={{
                                                components: {
                                                    Input: {
                                                        borderRadius: 20
                                                    }
                                                }
                                            }}>
                                                <Input className="w-[40%]" placeholder="Search ..." suffix={<IoMdSearch className="bg-gray-200 text-[1.7rem] p-1 rounded-full" />} />
                                            </ConfigProvider>
                                        </Flex>
                                        <Flex>
                                            <ConfigProvider theme={{
                                                components: {
                                                    Segmented: {
                                                        borderRadius: '20px',
                                                        itemSelectedBg: '#0BACFE',
                                                        itemColor: '#8B959F',
                                                        itemSelectedColor: 'white',
                                                        controlPaddingHorizontal: 18,
                                                        borderRadiusSM: 15
                                                    }
                                                }
                                            }}>
                                                <Segmented
                                                    options={['Studied', 'All']}
                                                    defaultValue="Studied"
                                                    onChange={(value) => {
                                                        console.log(value);
                                                    }}
                                                />
                                            </ConfigProvider>
                                        </Flex>
                                        <p className="text-[0.9rem] text-gray-400 mt-3 roboto-medium">Sorry, we don't have enough information for this yet</p>
                                    </Flex>
                                </Flex>
                            </Flex>
                        </Flex>
                    }
                    {dash === 'Assignments' &&
                        <Flex>
                            <Assignments />
                        </Flex>
                    }
                </Flex>
                :
                <Flex className="justify-center space-x-8 items-center w-[100%] h-[100%]">
                    <Flex onClick={() => setChildrens(!childrens)} className="cursor-pointer rounded-xl space-y-2 w-[16rem] items-center h-[11rem] justify-center bg-white flex-col">
                        <img src="./user3.jpg" alt="" className="rounded-full h-[7rem]" />
                        <p className="roboto-medium">Amelia Earhart</p>
                    </Flex>
                    <Flex onClick={() => setChildrens(!childrens)} className="cursor-pointer rounded-xl space-y-2 w-[16rem] items-center h-[11rem] justify-center bg-white flex-col">
                        <img src="./user2.png" alt="" className="rounded-full h-[7rem]" />
                        <p className="roboto-medium">Victor Earhart</p>
                    </Flex>
                </Flex>
            }
        </Flex>
    );
};

export default ParentDasboard;