import { Collapse, ConfigProvider, Flex, Input, Radio } from "antd";
import { IoCloseOutline } from "react-icons/io5";
import { AiOutlineSetting } from "react-icons/ai";
import { FaTableColumns } from "react-icons/fa6";
import { VscNote } from "react-icons/vsc";
import { IoMdArrowDropdown } from "react-icons/io";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import 'swiper/css/navigation';
import "swiper/css/pagination";
import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import { MdOutlineSlowMotionVideo } from "react-icons/md";

const CourseDetail = () => {
    const [tab, setTab] = useState(false);
    const swiperRef = useRef(null);
    const data = ['/download.jpeg', '/download2.jpeg']
    const [canSlidePrev, setCanSlidePrev] = useState(false);
    const [canSlideNext, setCanSlideNext] = useState(false);
    const [radioValue, setRadioValue] = useState("slideshow-1");
    const [maxStep, setMaxStep] = useState(0);
    const navigate = useNavigate();
    const [chooseKey, setChooseKey] = useState('Video')
    const [show, setShow] = useState(false);
    const HandleChoose = (item) => {
        setChooseKey(item)
        setShow(false)
    }
    const items = [
        {
            key: '1',
            label: <p className="text-[#004AB3] roboto-semibold text-[1rem]">Summary</p>,
            children: <p className="text-[0.8rem] roboto-medium">This nugget has learning material and questions covering the topic of Multiplying decimals 2.</p>,
        }
    ]
    const updateNavigation = () => {
        if (swiperRef.current) {
            setCanSlidePrev(!swiperRef.current.isBeginning);
            setCanSlideNext(!swiperRef.current.isEnd);
        }
    };

    const hanldeNext = () => {
        swiperRef.current?.slidePrev()

    }


    const handleChildChange = (child) => {
        if (child === 1 || maxStep >= child - 1) {
            setMaxStep(child); // update highest step
        }
    };
    const HandleNavigate = () =>{
        navigate('/path')
    }
    return (
        <Flex className="w-[100%] bg-[#F3F2EF]">
            <Flex className={`flex-col ml-[4.2rem] ${tab ? 'w-[100%]' : 'w-[75%]'} `}>
                <Flex className="px-4 py-2 w-[100%] items-center justify-between ">
                    <Flex className="items-center space-x-4">
                        <Flex onClick={HandleNavigate} className="cursor-pointer bg-[#98A0A9]/70 p-1 rounded-full">
                            <IoCloseOutline className="text-[2rem] text-white" />
                        </Flex>
                        <Flex className="flex-col">
                            <p className="roboto-semibold text-[#000]/70 text-[1.4rem]">Multiplying Decimals 2 [MF6.07]</p>
                            <p className="text-[0.85rem] roboto-medium text-[#6C7782]">My Recommended Path</p>
                        </Flex>
                    </Flex>
                    <Flex className="space-x-3 items-center">
                        <Flex onClick={() => setTab(!tab)} className="cursor-pointer bg-[#6C7782] p-[5px] rounded-full">
                            <FaTableColumns className="text-white text-[1rem]" />
                        </Flex>
                    </Flex>
                </Flex>
                <div className={`z-10 mt-2 bg-white rounded-full h-[1px]  w-[100%] `} />
                <Flex className="w-[100%] items-center h-[36rem] justify-center">
                    {maxStep == 0 ?
                        <>
                            {chooseKey === 'Video' ?
                                <Flex className="bg-white px-7 rounded-3xl py-5  h-[29rem]">
                                    <video src="/video.mp4" controls muted playsInline className="object-cover " />
                                </Flex>
                                :
                                <Swiper
                                    onSwiper={(swiper) => {
                                        swiperRef.current = swiper;
                                        // updateNavigation(); // initial state
                                    }}
                                    breakpoints={{
                                        0: { slidesPerView: 1 },
                                        380: { slidesPerView: 1 },
                                        460: { slidesPerView: 1 },
                                        640: { slidesPerView: 1 },
                                        860: { slidesPerView: 1 },
                                        1040: { slidesPerView: 1 },
                                    }}
                                    spaceBetween={10}
                                    grabCursor={true}
                                    centeredSlides={true}
                                    navigation={true}
                                    modules={[Navigation]}
                                    className="w-[70%]"
                                >
                                    {data?.map((item, index) => (
                                        <SwiperSlide key={index} className="">
                                            <Flex className="bg-white px-7 rounded-3xl py-5  h-[29rem]">
                                                <img src={item} alt="" className="" />
                                            </Flex>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            }
                        </>
                        :
                        <Flex className="space-y-2 flex-col bg-white px-7 rounded-3xl py-5  items-center justify-center w-[35rem] min-h-[18rem]">
                           <img src="/cal.png" alt=""/>
                            <p className="text-[2rem] font-semibold">0.67 × 0.13 =</p>
                            <Input />
                            <Flex className="w-[100%] pt-5 justify-between">
                                <button className="bg-[#6C7782] rounded-full py-2 px-4 text-white roboto-semibold">I DON'T KNOW</button>
                                <button className="bg-[#85D5FE] rounded-full py-2 px-4 text-white roboto-semibold">SUBMIT ANSWER</button>
                            </Flex>
                        </Flex>
                    }
                </Flex>
            </Flex>
            <div className={`z-10 mt-2 bg-white rounded-full h-[100%]  w-[1px] `} />
            <Flex className={`flex-col px-3 h-[39rem] justify-between pl-5 pt-4  ${tab ? 'hidden' : 'w-[20%]'} `}>
                <Flex className="flex-col space-y-5">
                    <Flex className="flex-col">
                        <p className="roboto-semibold text-[1.1rem] text-[#004AB3]">Learning Material</p>
                        <p className="text-[0.76rem] roboto-semibold text-[#6C7782]">Choose your material</p>
                    </Flex>
                    <Flex onClick={() => setShow(!show)} className="bg-white space-x-3 items-center px-3 py-[8px] rounded-xl justify-between">
                        {chooseKey === 'Video' ?
                            <Flex className="space-x-2 cursor-pointer items-center  px-2 ">
                                <MdOutlineSlowMotionVideo className="text-[2rem]  text-[#0BACFE]" />
                                <Flex className="flex-col">
                                    <p className="roboto-medium text-[0.9rem] ">Nilespark Explains</p>
                                    <p className="text-[0.73rem] group-hover:text-white roboto-semibold text-[#6C7782]">Video</p>
                                </Flex>
                            </Flex>
                            :
                            <Flex className="space-x-2 items-center">
                                <VscNote className="text-[2rem] text-[#0BACFE]" />
                                <Flex className="flex-col">
                                    <p className="roboto-medium text-[0.9rem] ">Nilespark Revision Cards</p>
                                    <p className="text-[0.73rem] roboto-semibold text-[#6C7782]">Slideshow</p>
                                </Flex>
                            </Flex>
                        }

                        <IoMdArrowDropdown onClick={() => setShow(!show)} className="cursor-pointer text-gray-400 text-[1.7rem]" />
                    </Flex>
                    {show &&
                        <Flex className="py-3 space-y-2 flex-col absolute bg-white border z-30 top-[3.7rem] rounded-lg shadow-lg w-[15rem] h-[10rem]">
                            <p className="text-gray-500 px-4 text-[0.8rem]">KEY LEARNING MATERIAL</p>
                            <hr className="w-[90%] mx-auto" />
                            <Flex onClick={() => HandleChoose('Video')} className="space-x-2 cursor-pointer items-center hover:bg-[#0BACFE] px-2 py-1 group hover:text-white">
                                <MdOutlineSlowMotionVideo className="text-[2rem] group-hover:text-white text-[#0BACFE]" />
                                <Flex className="flex-col">
                                    <p className="roboto-medium text-[0.9rem] ">Nilespark Explains</p>
                                    <p className="text-[0.73rem] group-hover:text-white roboto-semibold text-[#6C7782]">Video</p>
                                </Flex>
                            </Flex>
                            <Flex onClick={() => HandleChoose('Slideshow')} className="cursor-pointer space-x-2 items-center hover:bg-[#0BACFE] px-2 py-1 group hover:text-white">
                                <VscNote className="text-[2rem] group-hover:text-white text-[#0BACFE]" />
                                <Flex className="flex-col">
                                    <p className="roboto-medium text-[0.9rem] ">Nilespark Revision Cards</p>
                                    <p className="text-[0.73rem] group-hover:text-white roboto-semibold text-[#6C7782]">Slideshow</p>
                                </Flex>
                            </Flex>
                        </Flex>
                    }
                    <Flex className="flex-col relative space-y-1">
                        <ConfigProvider theme={{
                            components: {
                                Radio: {
                                    colorBgContainer: '',
                                    colorBorder: '#B5BBC1'
                                    // colorPrimary: '',
                                }
                            }
                        }}>
                            {chooseKey === 'Video' ?
                                <Radio checked className="text-[#004AB3] roboto-medium text-[0.85rem]">Nilespark Explains</Radio>
                                :
                                <Flex className="flex-col space-y-1">
                                    <Radio.Group
                                        value={radioValue}
                                        onChange={(e) => setRadioValue(e.target.value)}
                                        className="flex flex-col space-y-1"
                                    >
                                        {chooseKey === "Video" ? (
                                            <Radio value="video-1" className="text-[#004AB3] roboto-medium text-[0.85rem]">
                                                Nilespark Explains
                                            </Radio>
                                        ) : (
                                            <>
                                                <Radio
                                                    value="slideshow-1"
                                                    onChange={() => {
                                                        swiperRef.current?.slidePrev();
                                                        updateNavigation();
                                                    }}
                                                    className="text-[#004AB3] roboto-medium text-[0.85rem]"
                                                >
                                                    Multiplying Decimals 2: Method
                                                </Radio>
                                                <Radio
                                                    value="slideshow-2"
                                                    onChange={() => {
                                                        swiperRef.current?.slideNext();
                                                        updateNavigation();
                                                    }}
                                                    className="roboto-medium text-[0.85rem]"
                                                >
                                                    Multiplying Decimals 2: Example
                                                </Radio>
                                            </>
                                        )}
                                    </Radio.Group>
                                </Flex>
                            }
                            <div className="h-[0.7rem] w-[3px] absolute top-[15px] left-[5px] bg-[#B5BBC1]" />
                            <Flex className="flex-col space-y-2">
                                <Radio checked={maxStep > 0}>
                                    <Flex className="flex-col">
                                        <Flex className="">
                                            {[1, 2, 3, 4, 5, 6].map((num) => (
                                                <Radio
                                                    key={num}
                                                    checked={maxStep >= num}
                                                    onChange={() => handleChildChange(num)}
                                                    disabled={num !== 1 && maxStep < num - 1}
                                                />
                                            ))}
                                        </Flex>
                                    </Flex>
                                </Radio>
                            </Flex>
                        </ConfigProvider>
                    </Flex>
                </Flex>
                <Flex className="w-[100%] flex-col">
                    <div className={`z-10 bg-white rounded-full h-[1px]  w-[100%] `} />
                    <ConfigProvider
                        theme={{
                            components: {
                                Collapse: {
                                    headerBg: '#F3F2EF',
                                    colorBorder: '#F3F2EF',
                                    contentBg: '#F3F2EF'
                                }
                            }
                        }}>
                        < Collapse items={items} className="w-[100%]" />
                    </ConfigProvider>
                </Flex>
            </Flex>
            <Flex className="fixed bottom-0 right-0 justify-center items-center border-t-[0.4px]  border-[#fff]/20  left-0 w-[100%] z-20 h-[3.8rem] border-2 border-t-white backdrop-blur">
                <img src="/logo1.png" alt="login" className="h-[2rem] opacity-40 " />
                <Flex className="fixed right-0 mr-5 items-center ">
                    <Flex className="bg-[#004AB3] px-6 rounded-l-full py-2 mr-[-1rem] text-white">
                        <p>I am feeling Neutral</p>
                    </Flex>
                    <Flex className="bg-white rounded-full p-[5px]">
                        <img src="/neutral.svg" alt="login" className="h-[2.7rem] " />
                    </Flex>
                </Flex>
            </Flex>
        </Flex>
    );
};

export default CourseDetail;