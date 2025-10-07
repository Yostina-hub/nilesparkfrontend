import { ConfigProvider, Flex, Progress } from "antd";
import { MdOutlineInfo } from "react-icons/md";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { IoIosArrowBack, IoIosArrowDropleftCircle, IoIosArrowDroprightCircle, IoIosArrowForward } from "react-icons/io";
import { useEffect, useState } from "react";
import { AiOutlineQuestionCircle } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { FiAlertTriangle } from "react-icons/fi";
import { useProfile } from "../../services/useAuth";

const StudentPath = () => {
    const data = [
        { title: 'Multiplying Decimals 2[MF6.07]', subject: 'Mathematics', course: 'Mathematics IGCSE: Cambridge (Extended)', strand: 'Fractions, Decimals and Percentages', completion: 'N/A', lastScore: 'N/A', bestScore: 'N/A' },
        { title: 'Multiplying Decimals 3[MF6.07]', subject: 'Mathematics', course: 'Mathematics IGCSE: Cambridge (Extended)', strand: 'Fractions, Decimals and Percentages', completion: '90', lastScore: 'N/A', bestScore: 'N/A' },
        { title: 'Multiplying Decimals 4[MF6.07]', subject: 'Mathematics', course: 'Mathematics IGCSE: Cambridge (Extended)', strand: 'Fractions, Decimals and Percentages', completion: '50', lastScore: 'N/A', bestScore: 'N/A' },
        { title: 'Multiplying Decimals 5[MF6.07]', subject: 'Mathematics', course: 'Mathematics IGCSE: Cambridge (Extended)', strand: 'Fractions, Decimals and Percentages', completion: '10', lastScore: 'N/A', bestScore: 'N/A' },
        { title: 'Multiplying Decimals 6[MF6.07]', subject: 'Mathematics', course: 'Mathematics IGCSE: Cambridge (Extended)', strand: 'Fractions, Decimals and Percentages', completion: '70', lastScore: 'N/A', bestScore: 'N/A' },
        { title: 'Multiplying Decimals 7[MF6.07]', subject: 'Mathematics', course: 'Mathematics IGCSE: Cambridge (Extended)', strand: 'Fractions, Decimals and Percentages', completion: 'N/A', lastScore: 'N/A', bestScore: 'N/A' },
        { title: 'Multiplying Decimals 8[MF6.07]', subject: 'Mathematics', course: 'Mathematics IGCSE: Cambridge (Extended)', strand: 'Fractions, Decimals and Percentages', completion: '40', lastScore: 'N/A', bestScore: 'N/A' },
        { title: 'Multiplying Decimals 9[MF6.07]', subject: 'Mathematics', course: 'Mathematics IGCSE: Cambridge (Extended)', strand: 'Fractions, Decimals and Percentages', completion: '20', lastScore: 'N/A', bestScore: 'N/A' },
        { title: 'Multiplying Decimals 10[MF6.07]', subject: 'Mathematics', course: 'Mathematics IGCSE: Cambridge (Extended)', strand: 'Fractions, Decimals and Percentages', completion: 'N/A', lastScore: 'N/A', bestScore: 'N/A' },
        { title: 'Multiplying Decimals 11[MF6.07]', subject: 'Mathematics', course: 'Mathematics IGCSE: Cambridge (Extended)', strand: 'Fractions, Decimals and Percentages', completion: '100', lastScore: 'N/A', bestScore: 'N/A' },
        { title: 'Multiplying Decimals 12[MF6.07]', subject: 'Mathematics', course: 'Mathematics IGCSE: Cambridge (Extended)', strand: 'Fractions, Decimals and Percentages', completion: 'N/A', lastScore: 'N/A', bestScore: 'N/A' },
        { title: 'Multiplying Decimals 13[MF6.07]', subject: 'Mathematics', course: 'Mathematics IGCSE: Cambridge (Extended)', strand: 'Fractions, Decimals and Percentages', completion: 'N/A', lastScore: 'N/A', bestScore: 'N/A' },
    ]
    const assignments = [
        { subject: 'Geography', name: 'Year 10 HW w/c 15/7', detail: 'At home, complete the 2 nuggets set in constructive margins to reacp what we did last lesson and destructive margins tp prepare fro next.', Material: '2 Nuggets', Due: 'Tomorrow' },
        { subject: 'Geography', name: 'Year 10 HW w/c 15/7', detail: 'At home, complete the 2 nuggets set in constructive margins to reacp what we did last lesson and destructive margins tp prepare fro next.', Material: '2 Nuggets', Due: 'Last Week' },
        { subject: 'Geography', name: 'Year 10 HW w/c 15/7', detail: 'At home, complete the 2 nuggets set in constructive margins to reacp what we did last lesson and destructive margins tp prepare fro next.', Material: '2 Nuggets', Due: 'Tomorrow' },
        { subject: 'Geography', name: 'Year 10 HW w/c 15/7', detail: 'At home, complete the 2 nuggets set in constructive margins to reacp what we did last lesson and destructive margins tp prepare fro next.', Material: '2 Nuggets', Due: 'Last Week' },
        { subject: 'Geography', name: 'Year 10 HW w/c 15/7', detail: 'At home, complete the 2 nuggets set in constructive margins to reacp what we did last lesson and destructive margins tp prepare fro next.', Material: '2 Nuggets', Due: 'Tomorrow' },

    ]
    const [selected, setSelected] = useState(data?.[0]?.title)
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const [info, setInfo] = useState(false);
    console.log(selected)
    const handleInfo = () => {
        setInfo(!info)

    }
    const handleSelect = (title) => {
        setSelected(title)
    }
    return (
        <Flex className="w-[100%] max-h-[44.6rem] bg-[url('./bg-stu2.png')] bg-contain bg-repeat">
            <Flex className="w-[100%] max-h-[40rem]  ">
                <Flex className="flex-col w-[96%] ml-[4rem]  overflow-y-scroll scrollbar-thin scrollbar-thumb-[#E2E8F0] scrollbar-track-[#283039]">
                    <Flex className="flex-col backdrop-blur  items-center h-[26rem]  rounded-[1.3rem] m-5 bg-[#12161c]/40">
                        <Flex className="items-center space-x-2">
                            <p className="text-white text-[1.4rem] font-medium pt-3">Student's Recommended Path</p>
                            <AiOutlineQuestionCircle className="mt-4 text-gray-300 text-[1.3rem]" />
                        </Flex>
                        <Flex className=" items-center h-[26rem] w-[100%]">
                            <Flex className="absolute left-[-0.4rem] bg-white rounded-full text-white bg-[#838a91]">
                                <IoIosArrowBack className="text-[2.9rem] p-[7px] text-gray-400" />
                            </Flex>
                            {isLoading ?
                                <Flex className="w-[100%] justify-center items-center ">
                                    <img src="/10005.svg" alt="" className="z-20 absolute h-[16rem]" />
                                    <img src="/stu1.gif" alt="" className="z-10 rounded-full h-[14rem]" />

                                </Flex>
                                :
                                <Flex className="w-[100%] pl-[9.2rem]">
                                    <Swiper
                                        slidesPerView={4.2}
                                        spaceBetween={10}
                                        // centeredSlides={true}
                                        pagination={{
                                            clickable: true,
                                        }}
                                        modules={[Navigation]}
                                        className="mySwiper   "
                                    >
                                        {data.map((item, index) => (
                                            <SwiperSlide>
                                                <Flex onClick={() => handleSelect(item?.title)} className={`relative cursor-pointer flex-col  justify-between ${selected === item?.title && 'bg-[#333d48]/60 border border-gray-700 backdrop-blur'}  p-2  w-[17.5rem] h-[20rem] rounded-[1.2rem] `}>
                                                    {selected === item?.title ?
                                                        <Flex onClick={handleInfo} className="hover:text-white w-[100%] text-[1.4rem] text-gray-600 justify-end">
                                                            <MdOutlineInfo className=" " />
                                                        </Flex>
                                                        :
                                                        <div className="pt-7" />
                                                    }
                                                    {info && selected === item?.title &&
                                                        <Flex className="absolute flex-col space-y-3 z-40 top-[2.2rem] p-5 left-2 bg-[#333D48] backdrop-blur-lg rounded-lg border border-gray-600 w-[16.5rem] h-[17.2rem] flex-col">
                                                            <Flex className="flex-col space-y-1">
                                                                <p className="text-[#C3D800] text-[0.7rem] font-medium">Course</p>
                                                                <p className="text-white text-[0.7rem] font-medium">{item?.course}</p>
                                                            </Flex>
                                                            <Flex className="flex-col space-y-1">
                                                                <p className="text-[#C3D800] text-[0.7rem] font-medium">Strand</p>
                                                                <p className="text-white text-[0.7rem] font-medium">{item?.strand}</p>
                                                            </Flex>
                                                            <Flex className="flex-col space-y-1">
                                                                <p className="text-[#C3D800] text-[0.7rem] font-medium">Completion</p>
                                                                <p className="text-white text-[0.7rem] font-medium">{item?.completion}%</p>
                                                            </Flex>
                                                            <Flex className="flex-col space-y-1">
                                                                <p className="text-[#C3D800] text-[0.7rem] font-medium">Last score</p>
                                                                <p className="text-white text-[0.7rem] font-medium">{item?.lastScore}</p>
                                                            </Flex>
                                                            <Flex className="flex-col space-y-1">
                                                                <p className="text-[#C3D800] text-[0.7rem] font-medium">Best score</p>
                                                                <p className="text-white text-[0.7rem] font-medium">{item?.bestScore}</p>
                                                            </Flex>

                                                        </Flex>
                                                    }
                                                    <Flex className="relative w-[120px] h-[120px] mx-auto items-center  justify-center">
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
                                                                size={140}
                                                                strokeColor={'#0BACFE'}
                                                                strokeWidth={2}
                                                                percent={item?.completion}
                                                                className=""
                                                            />
                                                        </ConfigProvider>
                                                        <Flex className="absolute inset-0 flex items-center justify-center bg-[url('./stu2.svg')] bg-contain rounded-full w-fit mx-auto">
                                                            <img src="/stu3.svg" alt="path" className={` ${selected != item?.title && 'w-[7.2rem] h-[6.7rem]'} w-[8rem] h-[8rem] mx-auto `} />
                                                        </Flex>
                                                    </Flex>
                                                    <Flex className="bg-[#555A61]  w-[13%] ml-7 border border-gray-500 rounded-full ">
                                                        <img src="/focus.png" alt="" className="rounded-full p-[6px]" />
                                                    </Flex>
                                                    <Flex className="flex-col items-center">
                                                        <p className="text-[#C3D800] text-[0.76rem]">{item?.subject}</p>
                                                        <p className="text-white font-medium">{item?.title}</p>
                                                    </Flex>
                                                    {selected === item?.title ?
                                                        <Flex onClick={() => navigate('/course/1')} className="items-center justify-center pt-4 ">
                                                            <button className="text-white bg-[#004AB3] px-4 py-1 mb-2 rounded-2xl">Start</button>
                                                        </Flex>
                                                        :
                                                        <div className="pt-14" />}
                                                </Flex>
                                            </SwiperSlide>
                                        ))}
                                    </Swiper>
                                </Flex>
                            }
                            <Flex className="absolute z-30 right-[-0.4rem] bg-[#004AB3] rounded-full text-white bg-[#0BACFE]">
                                <IoIosArrowForward className="text-[2.9rem] p-[7px] text-white" />
                            </Flex>
                        </Flex>
                        <Flex className="w-[97%] mx-auto  bg-[#12161c]  px-2 pt-[-1px] items-end rounded-3xl h-[0.8rem] mb-2">
                            < Progress
                                type="line"
                                size={'100%'}
                                strokeColor={'#0BACFE'}
                                strokeWidth={2}
                                showInfo={false}
                                percent={30}
                                className=""
                            />
                        </Flex>
                    </Flex>
                    <Flex className="w-[97%] mx-auto space-x-5 h-fit mb-4">
                        <Flex className="w-[50%] flex-col backdrop-blur pb-2 items-center min-h-[13rem]  rounded-[1.3rem]  bg-[#12161c]/40 ">
                            <Flex className="items-center space-x-2">
                                <p className="text-white text-[1.4rem] font-medium pt-3">Due Assignments</p>
                                <AiOutlineQuestionCircle className="mt-4 text-gray-300 text-[1.3rem]" />
                            </Flex>
                            {assignments.length === 0 ?
                                <Flex className="flex-col">
                                    < img src="/ass.svg" alt="" className="pt-7 h-[6rem] invert" />
                                    <p className="text-gray-400 text-[0.9rem] mb-5 mt-2">No Assignments yet!</p>
                                </Flex>
                                :
                                <Flex className="flex-col w-[100%] space-y-2">
                                    <Flex className="text-white/50 roboto-medium text-[0.9rem] w-[100%] justify-between px-7">
                                        <p>Subject</p>
                                        <Flex className="space-x-24 ">
                                            <p>Material</p>
                                            <p>Due</p>
                                        </Flex>
                                    </Flex>
                                    {assignments?.map((item) =>
                                        <Flex className="flex-col space-y-1 text-white bg-[#333d48]/60 w-[96%] px-5 py-2 rounded-xl mx-auto">
                                            <Flex className="w-[100%]  justify-between">
                                                <p className="text-[#004AB3] roboto-semibold">{item?.subject}</p>
                                                <Flex className="text-[0.85rem] space-x-16">
                                                    <p>{item?.Material}</p>
                                                    <p>{item?.Due}</p>
                                                </Flex>
                                            </Flex>
                                            <p className="roboto-semibold pt-3">{item?.name}</p>
                                            <p className="roboto-normal opacity-70 text-[0.9rem]">{item?.detail}</p>
                                            {item?.Due === 'Last Week' &&
                                                <Flex className="flex-col space-y-3">
                                                    <hr className="" />
                                                    <Flex className="space-x-8 p-1 items-center">
                                                        <Flex className="roboto-medium text-[0.9rem] text-orange-400 items-center bg-orange-500/20 px-2 rounded-md space-x-2 ">
                                                            <FiAlertTriangle />
                                                            <p>Overdue</p>
                                                        </Flex>
                                                        <p className="roboto-medium text-[0.8rem] text-orange-400">Complete by Mon, 07 Apr, 2025</p>
                                                    </Flex>
                                                </Flex>
                                            }
                                        </Flex>
                                    )}
                                </Flex>
                            }
                        </Flex>
                        <Flex className="w-[50%] flex-col backdrop-blur items-center min-h-[13rem] rounded-[1.3rem]  bg-[#12161c]/40">
                            <Flex className="items-center space-x-2">
                                <p className="text-white text-[1.4rem] font-medium pt-3">Focus and Stretch</p>
                                <AiOutlineQuestionCircle className="mt-4 text-gray-300 text-[1.3rem]" />
                            </Flex>
                            <p className="text-gray-400 text-[0.9rem] mt-8">Sorry, there has not been enough activity for thsi yet</p>
                        </Flex>
                    </Flex>
                </Flex>
            </Flex>
            <Flex className="fixed bottom-0 right-0 justify-center items-center border-t-[0.4px]  border-[#fff]/20  left-0 w-[100%] z-20 h-[3.8rem] bg-[#12161c]/40 backdrop-blur">
                <img src="./logo1.png" alt="login" className="h-[2rem] opacity-30" />
                <Flex className="fixed right-0 mr-5 items-center ">
                    <Flex className="bg-[#004AB3] px-6 rounded-l-full py-2 mr-[-1rem] text-white">
                        <p>I am feeling Neutral</p>
                    </Flex>
                    <Flex className="bg-white rounded-full p-[5px]">
                        <img src="./neutral.svg" alt="login" className="h-[2.7rem] " />
                    </Flex>
                </Flex>
            </Flex>
        </Flex>
    );
};

export default StudentPath;