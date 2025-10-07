import { Flex, Input } from "antd";
import { Controller, useForm } from "react-hook-form";
import { IoIosArrowDropleftCircle } from "react-icons/io";
import { useNavigate } from "react-router-dom";

const ClassCode = () => {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm();
    const onSubmit = (data) => {
        console.log(data)
    }
    return (
        <Flex className="space-y-5 flex-col bg-[url('./login.jpg')] w-[100%]  items-center relative bg-cover h-screen">
            <div className="bg-[url('./bg-login.png')] z-10 w-[100%] h-screen absolute" />
            <Flex className="pt-[6rem] flex-col">
                <Flex className="flex-col items-center rounded-[3rem]  bg-[#F3F2EF] space-y-3 p-7  z-20 h-fit w-[25rem]">
                    <p className="text-[2rem] font-medium text-gray-700">I have a class code</p>
                    <p className="text-center text-gray-500 text-[0.94rem]">Create an account with GUBA with a code given to you by your teacher</p>
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-5 w-[100%] mt-5">
                        <Flex>
                            <div className="bg-white h-[1px] w-[100%] mt-2" />
                        </Flex>
                        <Flex className="flex-col space-y-2 w-[100%]">
                            <p className="font-medium text-[0.86rem]">Class code</p>
                            <Controller
                                name="username"
                                control={control}
                                rules={{ required: 'username or email is required' }}
                                render={({ field }) => <Input {...field} size="small" className=" h-[2.4rem]  backdrop-blur-lg font-semibold  rounded-lg" />}
                            />
                            {errors.username && <p className="text-[#ff0000] font-bold">{errors.username.message}</p>}
                        </Flex>
                        <button type="submit" className="bg-[#004AB3] text-white p-2 text-[0.85rem] font-medium rounded-3xl">SUBMIT</button>
                    </form>
                </Flex>
                <Flex onClick={() => navigate('/login')} className="cursor-pointer z-20 space-x-2 items-center text-[0.9rem] mt-3 text-gray-400 font-medium">
                    <IoIosArrowDropleftCircle className="text-[1.3rem] " />
                    <p>go back</p>
                </Flex>
            </Flex>
        </Flex >
    );
};

export default ClassCode;