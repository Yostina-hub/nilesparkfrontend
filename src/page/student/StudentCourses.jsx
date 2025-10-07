import { ConfigProvider, Flex, Progress } from "antd";

const StudentCourses = () => {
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
    return (
        <Flex className="w-[100%] max-h-[43.45rem] pt-[3.3rem] bg-[url('./bg-stu2.png')]  bg-contain bg-repeat">
            <Flex className="flex-col w-[96%] ml-[4rem]  overflow-y-scroll scrollbar-thin scrollbar-thumb-[#E2E8F0] scrollbar-track-[#283039]">
                <Flex className="fixed top-0 right-0 pl-[5rem] items-center border-b-[0.4px]  border-[#fff]/20  left-0 w-[100%] z-20 h-[3.8rem] bg-[#12161c]/40 backdrop-blur">
                    <p className="text-[1.4rem] text-white roboto-semibold">My Courses</p>
                </Flex>
                <Flex className="grid grid-cols-2 gap-10 pl-[1rem] pt-[2rem] pb-[5rem]">
                    {data?.map((item, index) =>
                        <Flex className="w-[97%] backdrop-blur pr-5 hover:-translate-y-2 transition duration-300 ease-in-out cursor-pointer bg-[#12161c]/40 shadow-lg justify-between items-center  rounded-l-[6rem] rounded-r-[0.7rem] py-2">
                            <Flex className="bg-[#182026] p-2 rounded-full ml-3" >
                                <Flex className=" flex items-center justify-center bg-[url('./stu2.svg')] bg-contain rounded-full w-fit mx-auto">
                                    <img src="/stu3.svg" alt="path" className={` w-[6rem] h-[6rem] mx-auto `} />
                                </Flex>
                            </Flex>
                            <Flex className="flex-col w-[81%] space-y-1 pl-5">
                                <p className="font-medium text-white text-[1.1rem]">About GUBA: Student</p>
                                <ConfigProvider
                                    theme={{
                                        components: {
                                            Progress: {
                                                remainingColor: '#182026',
                                            }
                                        }
                                    }}>
                                    <Flex className="flex-col leading-[0.2rem] pt-3">
                                        <Flex className="justify-between text-white text-[0.85rem]">
                                            <p className="text-gray-400 roboto-semibold">completion</p>
                                            <p className="text-gray-400 roboto-semibold">{item?.completion === 'N/A' ? 0 : item?.completion}%</p>
                                        </Flex>
                                        < Progress
                                            type="line"
                                            size={'100%'}
                                            strokeColor={'#0BACFE'}
                                            strokeWidth={6}
                                            showInfo={false}
                                            percent={item?.completion === 'N/A' ? 0 : item?.completion}
                                            className=""
                                        />
                                    </Flex>
                                    <Flex className="flex-col leading-[0.2rem] pt-2">
                                        <Flex className="justify-between text-white text-[0.85rem]">
                                            <p className="text-gray-400 roboto-semibold">average score</p>
                                            <p className="text-gray-400 roboto-semibold">{item?.bestScore === 'N/A' ? 0 : item?.bestScore}%</p>
                                        </Flex>
                                        < Progress
                                            type="line"
                                            size={'100%'}
                                            strokeColor={'#0BACFE'}
                                            strokeWidth={6}
                                            showInfo={false}
                                            percent={item?.bestScore === 'N/A' ? 0 : item?.bestScore}
                                            className=""
                                        />
                                    </Flex>
                                </ConfigProvider>
                            </Flex>
                        </Flex>
                    )}
                </Flex>
            </Flex>
        </Flex>
    );
};

export default StudentCourses;