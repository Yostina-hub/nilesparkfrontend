import { Flex, Table, Progress, ConfigProvider, Modal } from "antd";
import { useState } from "react";
import { GoPlus } from "react-icons/go";
import { IoCheckmarkSharp } from "react-icons/io5";
import CreateAssignments from "./CreateAssignments";
import { useNavigate } from "react-router-dom";

const data = [
    {
        key: '1',
        assignment_name: 'Aderin-Pocock, Maggie',
        status: 'In progress',
        start: 'Wed, 17 Jul, 15:00',
        due: 'Fir, 26 Jul, 09:30',
        completion: '11/11',
        averageScore: '61',
        averageTimeSpent: '1m 52s',
        nuggets: '2',
        createdby: 'Eleanor B Teacher'
    },
    {
        key: '2',
        assignment_name: 'Aderin-Pocock, Maggie',
        status: 'completed',
        start: 'Wed, 17 Jul, 15:00',
        due: 'Fir, 26 Jul, 09:30',
        completion: '11/11',
        averageScore: '61',
        averageTimeSpent: '1m 52s',
        nuggets: '2',
        createdby: 'Eleanor B Teacher'
    },
    {
        key: '3',
        assignment_name: 'Aderin-Pocock, Maggie',
        status: 'In progress',
        start: 'Wed, 17 Jul, 15:00',
        due: 'Fir, 26 Jul, 09:30',
        completion: '11/11',
        averageScore: '61',
        averageTimeSpent: '1m 52s',
        nuggets: '2',
        createdby: 'Eleanor B Teacher'
    },
    {
        key: '4',
        assignment_name: 'Aderin-Pocock, Maggie',
        status: 'completed',
        start: 'Wed, 17 Jul, 15:00',
        due: 'Fir, 26 Jul, 09:30',
        completion: '11/11',
        averageScore: '61',
        averageTimeSpent: '1m 52s',
        nuggets: '2',
        createdby: 'Eleanor B Teacher'
    },
    {
        key: '5',
        assignment_name: 'Aderin-Pocock, Maggie',
        status: 'completed',
        start: 'Wed, 17 Jul, 15:00',
        due: 'Fir, 26 Jul, 09:30',
        completion: '11/11',
        averageScore: '61',
        averageTimeSpent: '1m 52s',
        nuggets: '2',
        createdby: 'Eleanor B Teacher'
    },
    {
        key: '6',
        assignment_name: 'Aderin-Pocock, Maggie',
        status: 'completed',
        start: 'Wed, 17 Jul, 15:00',
        due: 'Fir, 26 Jul, 09:30',
        completion: '11/11',
        averageScore: '61',
        averageTimeSpent: '1m 52s',
        nuggets: '2',
        createdby: 'Eleanor B Teacher'
    },
    {
        key: '7',
        assignment_name: 'Aderin-Pocock, Maggie',
        status: 'completed',
        start: 'Wed, 17 Jul, 15:00',
        due: 'Fir, 26 Jul, 09:30',
        completion: '11/11',
        averageScore: '61',
        averageTimeSpent: '1m 52s',
        nuggets: '2',
        createdby: 'Eleanor B Teacher'
    }
];


const MainAssignments = () => {
    const navigate = useNavigate()
    const onChange = (pagination, filters, sorter, extra) => {
        console.log('params', pagination, filters, sorter, extra);
    };
    const [modal, setModal] = useState(false);
    const columns = [
        {
            title: 'ASSIGNMENT NAME',
            dataIndex: 'assignment_name',
            render: (_, record) =>
                <Flex onClick={() => navigate(`/assignment-detail/${record?.assignment_name}`)} className="space-x-1 cursor-pointer items-center">
                    <p className="roboto-semibold  hover:text-[#11ADFE] ">{record?.assignment_name}</p>
                </Flex>,
            fixed: 'left'
        },
        {
            title: 'STATUS',
            dataIndex: 'questions',
            render: (_, record) =>
                <Flex className="space-x-1 items-center">
                    <p className="roboto-medium text-[1.2rem] text-[#11ADFE]"><IoCheckmarkSharp /></p>
                </Flex>,
        },
        {
            title: 'START',
            dataIndex: 'start',
            render: (_, record) =>
                <Flex className="space-x-1 items-center">
                    <p className="roboto-medium">{record?.start}</p>
                </Flex>,
        },
        {
            title: 'DUE',
            dataIndex: 'due',
            render: (_, record) =>
                <Flex className="space-x-1 items-center">
                    <p className="roboto-medium">{record?.due}</p>
                </Flex>,
        },
        {
            title: 'COMPLETION',
            dataIndex: 'completion',
            render: (_, record) =>
                <Flex className="space-x-1 items-center">
                    <p className="roboto-medium">{record?.completion}</p>
                </Flex>,
        },
        {
            title: 'AVG. SCORE',
            dataIndex: 'averageLastScore',
            fixed: 'right',
            render: (_, record) =>
                <Flex className="flex-col">
                    <Flex className="items-center space-x-2">
                        <div className={`h-[0.5rem] w-[0.5rem] rounded-full ${record?.averageScore < 40 ? 'bg-[#FF6C02]' : record?.averageScore < 70 ? 'bg-[#F8C500]' : 'bg-[#33CD32]'}`} />
                        <p className="text-black roboto-medium">{record?.averageScore}<span className="text-[0.7rem]">%</span></p>
                    </Flex>
                    < Progress
                        type="line"
                        size={'100%'}
                        strokeColor={record?.averageScore < 40 ? '#FF6C02' : record?.averageScore < 70 ? '#F8C500' : '#33CD32'}
                        strokeWidth={4}
                        showInfo={false}
                        percent={record?.averageScore}
                        className="mt-[-0.7rem]"
                    />
                </Flex>
        },
        {
            title: 'AVG. TIME SPENT',
            dataIndex: 'averageTimeSpent',
            render: (_, record) =>
                <Flex className="space-x-1 items-center">
                    <p className="roboto-medium">{record?.averageTimeSpent}</p>
                </Flex>,
        },
        {
            title: 'NUGGETS',
            dataIndex: 'nuggets',
            render: (_, record) =>
                <Flex className="space-x-1 items-center">
                    <p className="roboto-medium">{record?.nuggets}</p>
                </Flex>,
        },
        {
            title: 'CREATED BY',
            dataIndex: 'createdby',
            render: (_, record) =>
                <Flex className="space-x-1 items-center">
                    <p className="roboto-medium">{record?.createdby}</p>
                </Flex>,
        },
    ];

    return (
        <Flex className="w-[98%]">
            <Flex className="p-4 flex-col bg-[#ffffff] w-[100%] min-h-[20rem] rounded-2xl">
                <Flex className="w-[100%] justify-between ">
                    <p className="roboto-semibold text-[1.2rem]">Assignments</p>
                    <Flex onClick={() => setModal(!modal)} className="items-center rounded-full roboto-medium cursor-pointer px-3 space-x-1 text-white bg-[#11ADFE]">
                        <GoPlus className="text-[1.2rem]" />
                        <p>create assignment</p>
                    </Flex>
                </Flex>
                <Flex className="w-[100%] pt-5">
                    <ConfigProvider theme={{
                        components: {
                            Table: {
                                headerColor: '#A3AAB4',
                            }
                        }
                    }}>
                        <Table
                            columns={columns}
                            dataSource={data}
                            onChange={onChange}
                            pagination={{ pageSize: 5 }}
                            className="w-[98%] roboto-normal"
                            showSorterTooltip={{ target: 'sorter-icon' }}
                        />
                    </ConfigProvider>
                </Flex>
            </Flex>
            <ConfigProvider theme={{
                components: {
                    Modal: {
                        contentBg: '#F3F2EF',
                        borderRadiusLG: 30
                    }
                }
            }} >
                <Modal
                    open={modal}
                    width={470}
                    onOk={() => setModal(!modal)}
                    onCancel={() => setModal(false)}
                    footer={null}
                    className="w-[90%] "
                >
                    <Flex className="w-[100%] ">
                        <CreateAssignments />
                    </Flex>
                </Modal>
            </ConfigProvider>
        </Flex>
    );
};

export default MainAssignments;