import { ConfigProvider, Flex, Select, Table, Progress } from "antd";
import { GrPowerReset } from "react-icons/gr";
import { MdArrowDropDown } from "react-icons/md";
import { RiTimerLine } from "react-icons/ri";
import { AiOutlineQuestion } from "react-icons/ai";
import { GoArrowUpRight } from "react-icons/go";

const datas = [
    { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 50 },
    { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 0 },
    { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 100 },
    { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 20 },
    { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 70 },
    { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 90 },
    { subject: 'Mathematics', course: 'Addition [MF1.01]', detail: 'Mathematics IGCSE: Cambridge (Extended)', time: '1m 58s', date: '22 Sept 2025', completion: 10 }
]

const columns = [
    {
        title: 'NAME',
        dataIndex: 'name',
        sorter: (a, b) => a.name.length - b.name.length,
        render: (_, record) =>
            <Flex className="space-x-1 items-center">
                <img src="/user.png" alt="" className="rounded-full h-[2rem]" />
                <p className="roboto-medium">{record?.name}</p>
            </Flex>,
        fixed: 'left'
    },

    {
        title: 'NUGGETS',
        dataIndex: 'nuggets',
        sorter: (a, b) => a.age - b.age,
        render: (_, record) =>
            <Flex className="space-x-1 items-center">
                <p className="roboto-medium">{record?.nuggets}</p>
            </Flex>,
    },
    {
        title: 'QUESTIONS',
        dataIndex: 'questions',
        sorter: (a, b) => a.age - b.age,
        render: (_, record) =>
            <Flex className="space-x-1 items-center">
                <p className="roboto-medium">{record?.questions}</p>
            </Flex>,
    },
    {
        title: 'STUDY TIME',
        dataIndex: 'studyTime',
        sorter: (a, b) => a.age - b.age,
        render: (_, record) =>
            <Flex className="space-x-1 items-center">
                <p className="roboto-medium">{record?.studyTime}</p>
            </Flex>,
    },
    {
        title: 'AVERAGE LAST SCORE',
        dataIndex: 'averageLastScore',
        sorter: (a, b) => a.age - b.age,
        fixed: 'right',
        render: (_, record) =>
            <Flex className="flex-col">
                <Flex className="items-center space-x-2">
                    <div className={`h-[0.5rem] w-[0.5rem] rounded-full ${record?.averageLastScore < 40 ? 'bg-[#FF6C02]' : record?.averageLastScore < 70 ? 'bg-[#F8C500]' : 'bg-[#33CD32]'}`} />
                    <p className="text-black roboto-medium">{record?.averageLastScore}<span className="text-[0.7rem]">%</span></p>
                </Flex>
                < Progress
                    type="line"
                    size={'100%'}
                    strokeColor={record?.averageLastScore < 40 ? '#FF6C02' : record?.averageLastScore < 70 ? '#F8C500' : '#33CD32'}
                    strokeWidth={4}
                    showInfo={false}
                    percent={record?.averageLastScore}
                    className="mt-[-0.7rem]"
                />
            </Flex>,

    }
];
const data = [
    {
        key: '1',
        name: 'Aderin-Pocock, Maggie',
        nuggets: '63',
        questions: '550',
        studyTime: '7h 47m',
        averageLastScore: '36',
    },
    {
        key: '2',
        name: 'Aderin-Pocock, Maggie',
        nuggets: '63',
        questions: '550',
        studyTime: '7h 47m',
        averageLastScore: '36',
    },
    {
        key: '3',
        name: 'Aderin-Pocock, Maggie',
        nuggets: '63',
        questions: '550',
        studyTime: '7h 47m',
        averageLastScore: '66',
    },
    {
        key: '4',
        name: 'Aderin-Pocock, Maggie',
        nuggets: '63',
        questions: '550',
        studyTime: '7h 47m',
        averageLastScore: '36',
    },
    {
        key: '5',
        name: 'Aderin-Pocock, Maggie',
        nuggets: '63',
        questions: '550',
        studyTime: '7h 47m',
        averageLastScore: '70',
    },
    {
        key: '6',
        name: 'Aderin-Pocock, Maggie',
        nuggets: '63',
        questions: '550',
        studyTime: '7h 47m',
        averageLastScore: '36',
    },
    {
        key: '7',
        name: 'Aderin-Pocock, Maggie',
        nuggets: '63',
        questions: '550',
        studyTime: '7h 47m',
        averageLastScore: '100',
    },
    {
        key: '8',
        name: 'Aderin-Pocock, Maggie',
        nuggets: '63',
        questions: '550',
        studyTime: '7h 47m',
        averageLastScore: '36',
    },
    {
        key: '9',
        name: 'Aderin-Pocock, Maggie',
        nuggets: '63',
        questions: '550',
        studyTime: '7h 47m',
        averageLastScore: '36',
    },
    {
        key: '10',
        name: 'Aderin-Pocock, Maggie',
        nuggets: '63',
        questions: '550',
        studyTime: '7h 47m',
        averageLastScore: '36',
    },
];

const Overview = () => {
    const onChange = (pagination, filters, sorter, extra) => {
        console.log('params', pagination, filters, sorter, extra);
    };
    return (
        <Flex className="flex-col w-[100%]">
            <Flex className="space-x-6">
                <Flex className="flex-col bg-[#0BACFE] h-[4rem] px-5 py-2 roboto-medium rounded-xl text-white">
                    <p>All</p>
                    <p className="text-[0.9rem] roboto-normal">All subjects</p>
                </Flex>
                <Flex className="bg-white space-y-1 flex-col leading-[0.8rem] roboto-medium rounded-xl px-1 h-[4rem]">
                    <p className="text-gray-500 roboto-normal px-4 pt-2">Science</p>
                    <ConfigProvider theme={{
                        components: {
                            Select: {
                                borderRadius: '20px',
                                colorBgContainer: 'white',
                                colorBorder: 'white',
                                activeBorderColor: '',
                                hoverBorderColor: '',
                                activeOutlineColor: 'white',

                            }
                        }
                    }}>
                        <Select
                            defaultValue="All"
                            style={{ width: 120 }}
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
            <Flex className="space-x-5 w-[99%] mt-6">
                <Flex className="w-[60%] flex-col space-y-5">
                    <Flex className="p-4 flex-col bg-[#ffffff] w-[100%] min-h-[20rem] rounded-2xl">
                        <Flex className="w-[100%] justify-between ">
                            <p className="roboto-semibold text-[1.2rem]">Class Activity</p>
                            <Flex className="bg-white flex-col leading-[0.8rem] roboto-medium rounded-xl px-1 h-[4rem]">
                                <ConfigProvider theme={{
                                    components: {
                                        Select: {
                                            borderRadius: '20px',
                                            colorBgContainer: '#F4F4F4',
                                            colorBorder: '#F4F4F4',
                                        }
                                    }
                                }}>
                                    <Select
                                        defaultValue="All time"
                                        style={{ width: 100 }}
                                        // onChange={handleChange}
                                        options={[
                                            { value: 'jack', label: 'Jack' },
                                            { value: 'lucy', label: 'Lucy' },
                                            { value: 'Yiminghe', label: 'yiminghe' },
                                            { value: 'disabled', label: 'Disabled', disabled: true },
                                        ]}
                                        suffixIcon={<MdArrowDropDown className="text-[1.4rem]" />}
                                        className="roboto-bold"
                                    />
                                </ConfigProvider>
                            </Flex>
                        </Flex>
                        <Flex className="w-[100%] space-x-5 justify-between">
                            <Flex className="space-x-3 text-[#333333] p-4 items-center bg-[#F8F8F9] w-[50%] h-[4.5rem] rounded-2xl">
                                <GrPowerReset className="text-[2rem] " />
                                <Flex className="flex-col leading-[1.2rem]">
                                    <p className=" text-[1.3rem]  roboto-semibold">823</p>
                                    <p className=" text-[0.8rem] roboto-medium">Nuggets Attempted</p>
                                </Flex>
                            </Flex>
                            <Flex className="space-x-3 text-[#333333] p-4 items-center bg-[#F8F8F9] w-[50%] h-[4.5rem] rounded-2xl">
                                <AiOutlineQuestion className="text-[2rem] " />
                                <Flex className="flex-col leading-[1.2rem]">
                                    <p className=" text-[1.3rem]  roboto-semibold">7413</p>
                                    <p className=" text-[0.8rem] roboto-medium">Questions Answered</p>
                                </Flex>
                            </Flex>
                            <Flex className="space-x-3 items-center  text-[#333333]  p-4 bg-[#F8F8F9] w-[50%] h-[4.5rem] rounded-2xl">
                                <RiTimerLine className="text-[2rem] " />
                                <Flex className="flex-col leading-[1.2rem]">
                                    <p className="text-[1.3rem] roboto-semibold">5d 19h</p>
                                    <p className=" text-[0.8rem] roboto-medium">Time Spent Studying</p>
                                </Flex>
                            </Flex>
                        </Flex>
                        <Flex>
                            <Flex className="w-[100%] pt-5">
                                <ConfigProvider theme={{
                                    components: {
                                        Table: {

                                        }
                                    }
                                }}>
                                    <Table
                                        columns={columns}
                                        dataSource={data}
                                        onChange={onChange}
                                        pagination={{ pageSize: 5 }}
                                        className="w-[98%]"
                                        showSorterTooltip={{ target: 'sorter-icon' }}
                                    />
                                </ConfigProvider>
                            </Flex>
                        </Flex>
                    </Flex>
                </Flex>
                <Flex className="w-[40%] flex-col space-y-5">
                    <Flex className="flex-col space-y-4 bg-[#ffffff] w-[100%] min-h-[20rem] p-4 rounded-2xl">
                        <Flex className="w-[100%] justify-between ">
                            <p className="roboto-semibold text-[1.1rem]">Recent Assignments</p>
                            <Flex className="items-center rounded-full roboto-semibold px-3 space-x-1 bg-[#E2F6FF] text-[#11ADFE]">
                                <p>view all</p>
                                <GoArrowUpRight />
                            </Flex>
                        </Flex>
                        <Flex className="border items-start h-[9rem] rounded-xl  space-x-4 p-3">
                            <Flex>
                                <Flex className=" flex items-center justify-center p-[1px] bg-[url('./stu2.svg')] bg-contain rounded-full w-fit ">
                                    <img src="/stu3.svg" alt="path" className={` w-[3rem] h-[3rem] mx-auto `} />
                                </Flex>
                            </Flex>
                            <Flex className="flex-col space-y-1 items-start">
                                <p className="px-2 bg-[#F0E0FF] roboto-semibold text-[0.9rem]  text-[#9641FF]">Overdue</p>
                                <p className="roboto-semibold text-[0.9rem] text-[#51EFCF]">Biology</p>
                                <p className="roboto-semibold">Week 3 biology</p>
                                <Flex className="space-x-4">
                                    <Flex className="flex-col ">
                                        <Flex className="items-center space-x-1">
                                            <div className={`h-[0.5rem] w-[0.5rem] rounded-full bg-[#0DACFE] }`} />
                                            <p className="roboto-medium text-[0.8rem] text-[#8B949E]">Completed by</p>
                                        </Flex>
                                        <p className="roboto-medium">0 of 14</p>
                                    </Flex>
                                    <Flex className="flex-col">
                                        <p className="roboto-medium text-[0.8rem] text-[#8B949E]">Due</p>
                                        <p className="roboto-medium">Wed, 02 Apr</p>
                                    </Flex>
                                </Flex>
                            </Flex>
                        </Flex>
                        <Flex className="border items-start h-[9rem] rounded-xl  space-x-4 p-3">
                            <Flex>
                                <Flex className=" flex items-center justify-center p-[1px] bg-[url('./stu2.svg')] bg-contain rounded-full w-fit ">
                                    <img src="/stu3.svg" alt="path" className={` w-[3rem] h-[3rem] mx-auto `} />
                                </Flex>
                            </Flex>
                            <Flex className="flex-col space-y-1 items-start">
                                <p className="px-2 bg-[#F0E0FF] roboto-semibold text-[0.9rem]  text-[#9641FF]">Overdue</p>
                                <p className="roboto-semibold text-[0.9rem] text-[#51EFCF]">Biology</p>
                                <p className="roboto-semibold">Week 3 biology</p>
                                <Flex className="space-x-4">
                                    <Flex className="flex-col ">
                                        <Flex className="items-center space-x-1">
                                            <div className={`h-[0.5rem] w-[0.5rem] rounded-full bg-[#0DACFE] }`} />
                                            <p className="roboto-medium text-[0.8rem] text-[#8B949E]">Completed by</p>
                                        </Flex>
                                        <p className="roboto-medium">0 of 14</p>
                                    </Flex>
                                    <Flex className="flex-col">
                                        <p className="roboto-medium text-[0.8rem] text-[#8B949E]">Due</p>
                                        <p className="roboto-medium">Wed, 02 Apr</p>
                                    </Flex>
                                </Flex>
                            </Flex>
                        </Flex>
                    </Flex>
                    <Flex className="flex-col space-y-4 bg-[#ffffff] w-[100%] min-h-[20rem] p-4 rounded-2xl">
                        <p className="roboto-semibold text-[1.1rem]">Class Courses</p>
                        {datas?.map((item, index) =>
                            <Flex className="ml-6 space-x-8 px-2  w-[90%] hover:border hover:shadow-xl hover:-translate-y-1 translation duration-150 ease-in-out rounded-xl py-2 items-start justify-between">
                                <Flex className="space-x-5 items-center">
                                    <Flex className=" flex items-center justify-center p-[1px] bg-[url('./stu2.svg')] bg-contain rounded-full w-fit ">
                                        <img src="/stu3.svg" alt="path" className={` w-[3rem] h-[3rem] mx-auto `} />
                                    </Flex>
                                    <Flex className="flex-col ">
                                        <p className="text-[#C3D800] roboto-medium text-[0.86rem]">{item?.subject}</p>
                                        <p className="roboto-semibold text-[0.9rem]">{item?.course}</p>
                                    </Flex>
                                </Flex>
                            </Flex>
                        )}
                    </Flex>
                </Flex>
            </Flex>
        </Flex >
    );
};

export default Overview;