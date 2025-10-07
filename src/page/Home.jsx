import { Flex } from "antd";

const Home = () => {
    return (
        <Flex className="w-[100%] flex-col">
            <Flex className="w-[100%] bg-white">
                <Flex className="w-[50%] flex-col mx-auto items-center justify-center">
                    <Flex className="text-[3rem] leading-[4rem] w-[60%] flex-col roboto-bold">
                        <p className="">Actionable intelligence for your</p>
                        <p className="text-[#0096F6]">home learning</p>
                    </Flex>
                    <Flex className="flex-col text-[1.2rem] text-gray-700 roboto-medium space-y-6 pl-36 pt-6">
                        <Flex className="">
                            <p>Proven to increase student attainment and progress</p>
                        </Flex>
                        <Flex>
                            <p>Thousands of learning videos and self-marking questions</p>
                        </Flex>
                        <Flex>
                            <p>Trusted by Primary, Secondary and Post-16 providers in over 70 countries</p>
                        </Flex>
                        <Flex>
                            <p>Combines learning science, AI and neuroscience</p>
                        </Flex>
                    </Flex>
                    <Flex className="roboto-semibold bg-[#0148AE] px-10 py-3 mt-10 text-white rounded-full ">
                        <p>Register</p>
                    </Flex>
                </Flex>
                <Flex className="w-[50%]">
                    <video src="/actionable-intelligence.mp4" autoPlay muted loop playsInline className="object-cover rounded-2xl  h-[35rem]" />
                </Flex>
            </Flex>
            <Flex className="bg-[#F8F9FC] h-[40rem] justify-evenly pt-36">
                <Flex className="flex-col w-[18%] space-y-2 items-center ">
                    <video src="/meter_1.0.mp4" autoPlay muted loop playsInline className="object-cover w-[15rem]" />
                    <p className="roboto-normal text-[1.7rem]">Accelerates learning</p>
                    <p className="roboto-medium text-[1.1rem] text-gray-500 text-center">Interlligent personalisation improves student engagement and understanding</p>
                </Flex>
                <Flex className="flex-col w-[18%]  space-y-2 items-center ">
                    <video src="/book-stack_1.2.mp4" autoPlay muted loop playsInline className="object-cover w-[7rem]" />
                    <p className="roboto-normal text-[1.7rem]">Reduces workload</p>
                    <p className="roboto-medium text-[1.1rem] text-gray-500 text-center">Saves teachers hours in marking, analysis and resource creation</p>
                </Flex>
                <Flex className="flex-col w-[18%] space-y-2  items-center ">
                    <video src="/arrow_1.0.mp4" autoPlay muted loop playsInline className="object-cover w-[12rem]" />
                    <p className="roboto-normal text-[1.7rem]">Enhances teaching</p>
                    <p className="roboto-medium text-[1.1rem] text-gray-500 text-center">Actionable data insights support timely, targeted interventions</p>
                </Flex>
            </Flex>
            <Flex className="bg-[#F8F9FC] h-[35rem]  ">
                <Flex className="w-[50%] flex-col ml-32 space-y-7">
                    <p className="roboto-bold text-[2.5rem]">See the impact of <span className="text-[#0148AE]">Nilespark</span></p>
                    <p className="w-[60%] text-[1.2rem] roboto-medium ">Nilespark is helping teachers make effective interventions and saving them time on marking and data analysis. Find out how it does all this and improves student performance.</p>
                    <Flex className="roboto-semibold w-[18rem] bg-[#0148AE] px-10 py-3 mt-10 text-white rounded-full ">
                        <p>Learn mote about our impact</p>
                    </Flex>
                </Flex>
                <Flex className="relative w-[50%]">
                    <Flex className="rounded-full bg-white absolute mt-[4rem] h-fit p-3">
                        <img src="/1.jpg" alt="" className="h-[22rem] rounded-full" />
                    </Flex>
                    <Flex className="rounded-full bg-white absolute mt-[-5rem] ml-[6rem] h-fit p-3">
                        <img src="/2.jpg" alt="" className="h-[7rem] rounded-full" />
                    </Flex>
                    <Flex className="rounded-full bg-white  absolute mt-[7rem] ml-[24rem] h-fit p-3">
                        <img src="/3.jpg" alt="" className="h-[17rem] rounded-full" />
                    </Flex>
                    <Flex className="rounded-full bg-white absolute mt-[-5rem] ml-[18rem] h-fit p-3">
                        <img src="/4.jpg" alt="" className="h-[10rem] w-[10rem] object-cover rounded-full" />
                    </Flex>
                    <Flex className="rounded-full bg-white absolute mt-[26rem] ml-[22rem] h-fit p-3">
                        <img src="/5.png" alt="" className=" rounded-full" />
                    </Flex>
                    <Flex className="rounded-full bg-white absolute mt-[-1rem] ml-[30rem] h-fit p-3">
                        <img src="/6.png" alt="" className="rounded-full" />
                    </Flex>
                    <Flex className="rounded-full bg-white absolute mt-[-1rem]  h-fit p-3">
                        <img src="/7.png" alt="" className=" rounded-full" />
                    </Flex>
                </Flex>
            </Flex>
            <Flex className="bg-[#F8F9FC] h-[40rem]  ">
                
            </Flex>
        </Flex>
    );
};

export default Home;