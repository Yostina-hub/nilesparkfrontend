import { ConfigProvider, Flex, Progress, Segmented, Select, Table } from "antd";
const columns = [
    {
        dataIndex: '',
        render: () => <div className="h-[0.5rem] w-[0.5rem] rounded-full bg-[#0BACFE]" />,
    },
    {
        title: 'ASSIGNMENT NAME',
        dataIndex: 'assignment_name',
        sorter: (a, b) => a.name.length - b.name.length,
    },
    {
        title: 'SUBJECT',
        dataIndex: 'subject',
        sorter: (a, b) => a.age - b.age,
    },
    {
        title: 'CONTENT',
        dataIndex: 'content',
        sorter: (a, b) => a.age - b.age,
    },
    {
        title: 'START',
        dataIndex: 'start',
        sorter: (a, b) => a.age - b.age,
    },
    {
        title: 'DUE',
        dataIndex: 'due',
        sorter: (a, b) => a.age - b.age,
    },
    {
        title: 'COMPLETION',
        dataIndex: 'completion',
        sorter: (a, b) => a.age - b.age,
    },
    {
        title: 'COMPLETED',
        dataIndex: 'completed',
        sorter: (a, b) => a.age - b.age,
    },
    {
        title: 'SCORE',
        dataIndex: 'score',
        sorter: (a, b) => a.age - b.age,
        render: (_, record) =>
            <Flex className="flex-col">
                <Flex className="items-center space-x-2">
                    <div className="h-[0.5rem] w-[0.5rem] rounded-full bg-[#0BACFE]" />
                    <p className="text-black">{record?.score}<span className="text-[0.7rem]">%</span></p>
                </Flex>
                < Progress
                    type="line"
                    size={'100%'}
                    strokeColor={'#0BACFE'}
                    strokeWidth={4}
                    showInfo={false}
                    percent={record?.score}
                    className="mt-[-0.7rem]"
                />
            </Flex>,

    },
    {
        title: 'TIME SPENT',
        dataIndex: 'time_spent',
        sorter: (a, b) => a.age - b.age,
    },
];
const data = [
    {
        key: '1',
        assignment_name: 'A View From the Bridge',
        subject: 'English Literature',
        content: 'Task',
        start: '14 Oct 2022',
        due: '19 Oct 2022',
        completion: 'Not Completed',
        completed: '',
        score: '70',
        time_spent: 'No time spent'
    },
    {
        key: '2',
        assignment_name: 'A View From the Bridge',
        subject: 'English Literature',
        content: 'Task',
        start: '14 Oct 2022',
        due: '19 Oct 2022',
        completion: 'Not Completed',
        completed: '',
        score: '70',
        time_spent: 'No time spent'
    },
    {
        key: '3',
        assignment_name: 'A View From the Bridge',
        subject: 'English Literature',
        content: 'Task',
        start: '14 Oct 2022',
        due: '19 Oct 2022',
        completion: 'Not Completed',
        completed: '',
        score: '70',
        time_spent: 'No time spent'
    },
    {
        key: '4',
        assignment_name: 'A View From the Bridge',
        subject: 'English Literature',
        content: 'Task',
        start: '14 Oct 2022',
        due: '19 Oct 2022',
        completion: 'Not Completed',
        completed: '',
        score: '70',
        time_spent: 'No time spent'
    },
    {
        key: '5',
        assignment_name: 'A View From the Bridge',
        subject: 'English Literature',
        content: 'Task',
        start: '14 Oct 2022',
        due: '19 Oct 2022',
        completion: 'Not Completed',
        completed: '',
        score: '70',
        time_spent: 'No time spent'
    },
    {
        key: '6',
        assignment_name: 'A View From the Bridge',
        subject: 'English Literature',
        content: 'Task',
        start: '14 Oct 2022',
        due: '19 Oct 2022',
        completion: 'Not Completed',
        completed: '',
        score: '70',
        time_spent: 'No time spent'
    },
    {
        key: '7',
        assignment_name: 'A View From the Bridge',
        subject: 'English Literature',
        content: 'Task',
        start: '14 Oct 2022',
        due: '19 Oct 2022',
        completion: 'Not Completed',
        completed: '',
        score: '70',
        time_spent: 'No time spent'
    },
    {
        key: '8',
        assignment_name: 'A View From the Bridge',
        subject: 'English Literature',
        content: 'Task',
        start: '14 Oct 2022',
        due: '19 Oct 2022',
        completion: 'Not Completed',
        completed: '',
        score: '70',
        time_spent: 'No time spent'
    },
    {
        key: '9',
        assignment_name: 'A View From the Bridge',
        subject: 'English Literature',
        content: 'Task',
        start: '14 Oct 2022',
        due: '19 Oct 2022',
        completion: 'Not Completed',
        completed: '',
        score: '70',
        time_spent:'No time spent'
    },
    {
        key: '10',
        assignment_name: 'A View From the Bridge',
        subject: 'English Literature',
        content: 'Task',
        start: '14 Oct 2022',
        due: '19 Oct 2022',
        completion: 'Not Completed',
        completed: '',
        score: '70',
        time_spent: 'No time spent'
    },
];
const Assignments = () => {
    const onChange = (pagination, filters, sorter, extra) => {
        console.log('params', pagination, filters, sorter, extra);
    };
    return (
        <Flex className="flex-col w-[100%]">
            <Flex className="w-[100%] py-2">
                <Flex className="items-center space-x-2">
                    <p className="text-gray-400 text-[0.85rem] roboto-semibold">Subject</p>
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
                <div className={`z-10 bg-white rounded-full h-[100%]  w-[1.5px] `} />
                <Flex className="w-[80%] items-center space-x-3 pl-2">
                    <p className="text-gray-400 text-[0.85rem] roboto-semibold">Show</p>
                    <ConfigProvider theme={{
                        components: {
                            Segmented: {
                                borderRadius: '20px',
                                itemSelectedBg: '#0BACFE',
                                itemColor: '#8B959F',
                                itemSelectedColor: 'white',
                                controlPaddingHorizontal: 18,
                                borderRadiusSM: 15,
                                trackBg: 'white',
                                trackPadding: 3
                            }
                        }
                    }}>
                        <Segmented
                            options={['all', 'active', 'past']}
                            defaultValue="all"
                            onChange={(value) => {
                                console.log(value);
                            }}
                        />
                    </ConfigProvider>
                </Flex>
                <div className={`z-10 bg-white rounded-full h-[100%]  w-[1.5px] `} />
                <Flex>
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
                            placeholder="Options"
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
                </Flex>
            </Flex>
            <div className={`z-10 mt-2 bg-white rounded-full h-[1px]  w-[100%] `} />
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
                        className="w-[98%]"
                        showSorterTooltip={{ target: 'sorter-icon' }}
                    />
                </ConfigProvider>
            </Flex>
        </Flex>
    );
};

export default Assignments;