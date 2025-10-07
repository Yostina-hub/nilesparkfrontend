import { ConfigProvider, Flex, Select } from "antd";
import { useState } from "react";
import Overview from "../../components/teacher/Overview";
import MainAssignments from "../../components/teacher/MainAssignments";
import { useNavigate } from "react-router-dom";

const TeacherDashboard = () => {
    const item = ['My Classes', 'All Classes', 'Students'];
    const [tecDash, setTecDash] = useState(item?.[0])
    const classes = ['Year 6']
    const navigate = useNavigate()
    console.log(tecDash)
    return (
        <Flex className="flex-col w-[100%] ml-[4rem] bg-[#F3F2EF] pt-3">
            <p className="roboto-semibold text-[#000]/70 pl-[1.5rem] text-[1.6rem]">Teacher Dashboard</p>
            <div className={`z-10 mt-2 bg-white rounded-full h-[1px]  w-[100%] `} />
            <Flex className="flex-col relative w-[100%] pl-[1.5rem] pt-[0.5rem]  pb-[2rem] w-[100%]">
                <Flex className="z-20 space-x-6">
                    {item?.map((itm, index) =>
                        <Flex onClick={() => setTecDash(itm)} className={`flex-col space-y-1 justify-center items-center cursor-pointer ${itm === tecDash ? '' : ''}`}>
                            <p className={`${itm === tecDash && ' text-gray-800'} text-gray-400 roboto-medium text-[1.1rem]`}>{itm}</p>
                            <div className={`${itm === tecDash && 'bg-[#004AB3] '}  rounded-full h-[3px] w-[5rem]`} />
                        </Flex>
                    )}
                </Flex>
                <div className={`z-10 top-[2.4rem]  bg-white rounded-full h-[1px] absolute w-[100%] ml-1`} />
                {tecDash === 'My Classes' &&
                    <Flex className="space-y-3 flex-col w-[100%] min-h-[40.1rem] pt-[1rem]">
                        <Flex className="items-center space-x-5">
                            <p className="roboto-medium  text-gray-400">Academic Year: </p>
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
                                    defaultValue="2023/24"
                                    style={{ width: 140 }}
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
                        <Flex>
                            {classes?.map((item) =>
                                <Flex onClick={() => navigate(`/classes/${item}`)} className="cursor-pointer p-4 rounded-2xl shadow-xl bg-white w-[16rem]">
                                    <p>{item}</p>
                                </Flex>
                            )}
                        </Flex>
                    </Flex>
                }
                {tecDash === 'All Classes' &&
                    <Flex className="w-[100%] min-h-[20rem] pt-[1rem]">
                        <MainAssignments />
                    </Flex>
                }
                {tecDash === 'Students' &&
                    <Flex className="w-[100%] min-h-[40.1rem] pt-[2rem]">
                    </Flex>
                }
            </Flex>
        </Flex>
    );
};

export default TeacherDashboard;