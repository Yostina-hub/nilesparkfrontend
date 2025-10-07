import { Flex } from "antd";
import { useState } from "react";
import Overview from "../../components/teacher/Overview";
import MainAssignments from "../../components/teacher/MainAssignments";
import { useNavigate, useParams } from "react-router-dom";
import { IoIosArrowBack } from "react-icons/io";

const ClassDetail = () => {
    const { id } = useParams();
    const item = ['Overview', 'Assignments', 'Courses', 'Markbook', 'Nuggets', 'Interventions']
    const [tecDash, setTecDash] = useState(item?.[0])
    const navigate= useNavigate();
    console.log(tecDash)
    return (
        <Flex className="flex-col w-[100%] ml-[4rem] bg-[#F3F2EF] pt-3">
            <Flex className="pl-[1.5rem] items-center space-x-3">
                <Flex onClick={() => navigate('/teacher-dashboard')} className="cursor-pointer bg-[#0BACFE] rounded-full p-1 text-white">
                    <IoIosArrowBack className="text-[1.7rem]" />
                </Flex>
                <Flex className="flex-col leading-[1.6rem] ">
                    <p className="roboto-semibold text-[#000]/70  text-[1.6rem]">{id}</p>
                    <p className="roboto-medium text-gray-500">My Classes</p>
                </Flex>
            </Flex>
            <div className={`z-10 mt-2 bg-white rounded-full h-[1px]  w-[100%] `} />
            <Flex className="flex-col relative w-[100%] pl-[1.5rem] pt-[0.5rem]  pb-[2rem] w-[100%]">
                <Flex className="z-20 space-x-6">
                    {item?.map((itm, index) =>
                        <Flex onClick={() => setTecDash(itm)} className={`flex-col space-y-1 justify-center items-center cursor-pointer ${itm === tecDash ? '' : ''}`}>
                            <p className={`${itm === tecDash && ' text-gray-500'} text-gray-400 roboto-normal text-[1.1rem]`}>{itm}</p>
                            <div className={`${itm === tecDash && 'bg-[#004AB3] '}  rounded-full h-[3px] w-[5rem]`} />
                        </Flex>
                    )}
                </Flex>
                <div className={`z-10 top-[2.4rem]  bg-white rounded-full h-[1px] absolute w-[100%] ml-1`} />
                {tecDash === 'Overview' &&
                    <Flex className="w-[100%] min-h-[40.1rem] pt-[1rem]">
                        <Overview />
                    </Flex>
                }
                {tecDash === 'Assignments' &&
                    <Flex className="w-[100%] min-h-[20rem] pt-[1rem]">
                        <MainAssignments />
                    </Flex>
                }
                {tecDash === 'Courses' &&
                    <Flex className="w-[100%] min-h-[40.1rem] pt-[2rem]">
                    </Flex>
                }
                {tecDash === 'Markbook' &&
                    <Flex className="w-[100%] min-h-[40.1rem] pt-[2rem]">
                    </Flex>
                }
                {tecDash === 'Nuggets' &&
                    <Flex className="w-[100%] min-h-[40.1rem] pt-[2rem]">
                    </Flex>
                }
                {tecDash === 'Interventions' &&
                    <Flex className="w-[100%] min-h-[40.1rem] pt-[2rem]">
                    </Flex>
                }
            </Flex>
        </Flex>
    );
};

export default ClassDetail;