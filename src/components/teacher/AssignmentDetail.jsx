import { Collapse, ConfigProvider, Flex, Modal } from "antd";
import { GoInfo, GoPlus } from "react-icons/go";
import { IoIosArrowBack } from "react-icons/io";
import { MdOutlineModeEdit } from "react-icons/md";
import { useNavigate, useParams } from "react-router-dom";
import EditAssignments from "./EditAssignments";
import { useState } from "react";
import AddNuggets from "./AddNuggets";

const AssignmentDetail = () => {
    const items = [
        {
            key: '1',
            label:
                <Flex className="flex-col space-y-1">
                    <p className="roboto-medium">Finding Percentages 1(Calculator)</p>
                    <hr />
                </Flex>,
            children: <p>mmm</p>,
            extra: ''
        },
        {
            key: '2',
            label:
                <Flex className="flex-col space-y-1">
                    <p className="roboto-medium">Finding Percentages 2(Calculator)</p>
                    <hr />
                </Flex>,
            children: <p>mmn</p>,
        },
        {
            key: '3',
            label:
                <Flex className="flex-col space-y-1">
                    <p className="roboto-medium">Finding Percentages 3(Calculator)</p>
                    <hr />
                </Flex>,
            children: <p>,m,m</p>,
        },
    ];
    const { id } = useParams();
    const navigate = useNavigate()
    const [editModal, setEditModal] = useState(false);
    const [addNuggets, setAddNuggets] = useState(false);
    return (
        <Flex className="flex-col w-[100%] ml-[4rem] bg-[#F3F2EF] pt-3">
            <Flex className="pl-[1.5rem] items-center space-x-3">
                <Flex onClick={() => navigate('/classes/Year 6')} className="cursor-pointer bg-[#0BACFE] rounded-full p-1 text-white">
                    <IoIosArrowBack className="text-[1.7rem]" />
                </Flex>
                <Flex className="flex-col leading-[1.6rem] ">
                    <p className="roboto-semibold text-[#000]/70  text-[1.6rem]">{id}</p>
                    <Flex className="space-x-2 text-[0.9rem]">
                        <p className="roboto-medium text-gray-400">My Classes /</p>
                        <p className="roboto-medium text-gray-400">Year 6 /</p>
                        <p className="roboto-medium text-gray-400">Assignments </p>
                    </Flex>
                </Flex>
            </Flex>
            <div className={`z-10 mt-2 bg-white rounded-full h-[1px]  w-[100%] `} />
            <Flex className="flex-col relative w-[100%] pl-[1.5rem] pt-[0.5rem]  pb-[2rem] w-[100%]">
                <Flex className="z-20 space-x-6">
                    <Flex className={`flex-col space-y-1 justify-center items-center cursor-pointer`}>
                        <p className={` text-gray-600 roboto-medium text-[1.1rem]`}>Settings</p>
                        <div className={`bg-[#004AB3]  rounded-full h-[3px] w-[5rem]`} />
                    </Flex>
                </Flex>
                <div className={`z-10 top-[2.4rem]  bg-white rounded-full h-[1px] absolute w-[100%] ml-1`} />
                <Flex className="w-[100%] items-start h-fit pt-[1rem] space-x-6">
                    <Flex className="space-y-3 flex-col w-[50%] bg-white p-4 rounded-xl shadow-lg">
                        <Flex className="w-[100%] justify-between">
                            <Flex className=" items-center space-x-4">
                                <p className="roboto-semibold text-[1.2rem]">Assignments Settings</p>
                                <p className="text-[#0BACFE] bg-[#0BACFE]/10 px-3 roboto-medium rounded-md">Scheduled</p>
                            </Flex>
                            <Flex onClick={() => setEditModal(!editModal)} className="cursor-pointer roboto-medium items-center text-white bg-[#0BACFE] rounded-full px-3 space-x-1">
                                <MdOutlineModeEdit />
                                <p>edit</p>
                            </Flex>
                        </Flex>
                        <Flex className="space-x-4 pt-1">
                            <Flex className="roboto-medium min-w-[10rem] flex-col p-3 bg-gray-100 rounded-2xl">
                                <p className="text-gray-400 text-[0.86rem]">Name</p>
                                <p>Maths Class 2C</p>
                            </Flex>
                            <Flex className="roboto-medium min-w-[10rem] flex-col p-3 bg-gray-100 rounded-2xl">
                                <p className="text-gray-400 text-[0.86rem]">Subject</p>
                                <p>Mathematics</p>
                            </Flex>
                        </Flex >
                        <Flex className="roboto-medium min-w-[10rem] flex-col p-3 bg-gray-100 rounded-2xl">
                            <p className="text-gray-400 text-[0.86rem]">Instructions</p>
                            <p className="text-gray-400 ">No instructions</p>
                        </Flex>
                        <Flex className="space-x-4 pt-1">
                            <Flex className="roboto-medium min-w-[10rem] flex-col p-3 bg-gray-100 rounded-2xl">
                                <p className="text-gray-400 text-[0.86rem]">Start Time</p>
                                <p>Tue, 04 Jun, 16:30</p>
                            </Flex>
                            <Flex className="roboto-medium min-w-[10rem] flex-col p-3 bg-gray-100 rounded-2xl">
                                <p className="text-gray-400 text-[0.86rem]">Due Time</p>
                                <p>Wed, 05 Jun, 22:00</p>
                            </Flex>
                        </Flex >
                        <Flex className="space-x-4 pt-1">
                            <Flex className="roboto-medium min-w-[10rem] flex-col p-3 bg-gray-100 rounded-2xl">
                                <p className="text-gray-400 text-[0.86rem]">Late Submission</p>
                                <p> 1 week</p>
                            </Flex>
                            <Flex className="roboto-medium min-w-[10rem] flex-col p-3 bg-gray-100 rounded-2xl">
                                <p className="text-gray-400 text-[0.86rem]">Multiple Attempts</p>
                                <p>Yes</p>
                            </Flex>
                        </Flex >
                        <Flex className="roboto-medium min-w-[10rem] flex-col p-3 bg-gray-100 rounded-2xl">
                            <p className="text-gray-400 text-[0.86rem]">Last Updated By</p>
                            <p className="">UAT Teacher24, today at 15:49</p>
                        </Flex>
                    </Flex>
                    <Flex className="flex-col w-[47%] p-4 rounded-2xl shadow-md bg-white">
                        <Flex className="w-[100%] justify-between">
                            <Flex className=" items-center space-x-1">
                                <p className="roboto-semibold text-[1.2rem]">Nuggets</p>
                                <GoInfo className="text-gray-400" />
                                <p className="bg-gray-100 px-2 roboto-medium rounded">2</p>
                            </Flex>
                            <Flex onClick={() => setAddNuggets(!addNuggets)} className="cursor-pointer roboto-medium items-center text-white bg-[#0BACFE] rounded-full px-3 space-x-1">
                                <GoPlus className="text-[1.3rem]" />
                                <p>add nuggets</p>
                            </Flex>
                        </Flex>
                        <Collapse defaultActiveKey={['1']} ghost items={items} />
                    </Flex>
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
                    open={editModal}
                    width={470}
                    onOk={() => setEditModal(!editModal)}
                    onCancel={() => setEditModal(false)}
                    footer={null}
                    className="w-[90%] "
                >
                    <Flex className="w-[100%] ">
                        <EditAssignments />
                    </Flex>
                </Modal>
            </ConfigProvider>
            <ConfigProvider theme={{
                components: {
                    Modal: {
                        contentBg: '#F3F2EF',
                        borderRadiusLG: 30
                    }
                }
            }} >
                <Modal
                    open={addNuggets}
                    width={800}
                    onOk={() => setAddNuggets(!addNuggets)}
                    onCancel={() => setAddNuggets(false)}
                    footer={null}
                    className="w-[90%] mt-[-3rem]"
                >
                    <Flex className="w-[100%]">
                        <AddNuggets />
                    </Flex>
                </Modal>
            </ConfigProvider>
        </Flex>
    );
};

export default AssignmentDetail;