import { Checkbox, ConfigProvider, Flex, Input } from "antd";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { IoIosArrowForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useLogin, useProfile } from "../../services/useAuth";

const Login = () => {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm();
    const { mutate } = useLogin();
    const {data, error} = useProfile();
    console.log(data, error)
    const [showPassword, setShowPassword] = useState(false);
    const onSubmit = (data) => {
        mutate(data, {
            onSuccess: (newData) => {
                console.log("Success:", newData);
            },
        })
    }
    return (
        <Flex className="space-y-5 flex-col bg-[url('./login.jpg')] w-[100%] justify-center items-center relative bg-cover min-h-screen">
            <div className="bg-[url('./bg-login.png')] z-10 w-[100%] min-h-screen absolute" />
            <Flex className="flex-col rounded-[3rem] bg-[#F3F2EF]  p-7 z-20 min-h-[80%] w-[25rem]">
                <Flex className="items-center justify-evenly w-[100%]">
                    {/* <img src="./guba2g.png" alt="logo" className="h-[4rem] mb-5" /> */}
                    <img src="./logo.png" alt="login" className="h-[4rem] mb-5" />
                </Flex>
                <Flex className="pb-10">
                    <div className="bg-white h-[1px] w-[100%]" />
                </Flex>
                <Flex>
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-5 w-[100%] mt-5">
                        <Flex className="flex-col space-y-1 w-[100%]">
                            <p className="font-medium text-[0.86rem]">Email</p>
                            <Controller
                                name="email"
                                control={control}
                                rules={{ required: 'Email is required' }}
                                render={({ field }) => <Input {...field} size="small" className="  h-[2.4rem]  backdrop-blur-lg font-semibold  rounded-lg" />}
                            />
                            {errors.email && <p className="text-[#ff0000] font-bold">{errors.email.message}</p>}
                        </Flex>
                        <Flex className="flex-col  space-y-1 w-[100%]">
                            <Flex className="w-[100%] justify-between">
                                <p className="font-medium text-[0.86rem]">Password</p>
                                <p className=" text-[0.8rem] text-gray-500">Forgot your Password?</p>
                            </Flex>
                            <ConfigProvider theme={{
                                components: {
                                    Input: {
                                        borderRadiusLG: '10px',
                                    }
                                }
                            }}>
                                <Controller
                                    name="password"
                                    control={control}
                                    rules={{
                                        required: 'password is required', minLength: {
                                            value: 10,
                                            message: "Password must be at least 10 characters long",
                                        },
                                    }}
                                    render={({ field }) => <Input {...field} size="small" type={showPassword ? 'text' : 'password'} className="h-[2.4rem] backdrop-blur-lg   font-semibold  rounded-lg" />}
                                />
                                {errors.password && <p className="text-[#ff0000] font-bold">{errors.password.message}</p>}
                            </ConfigProvider>
                            <Checkbox onClick={() => setShowPassword(!showPassword)} className="pt-2 ">Show password</Checkbox>
                        </Flex>
                        <button type="submit" className="bg-[#004AB3] text-white p-2 rounded-3xl">SIGN IN</button>
                        <Flex className="items-center space-x-3">
                            <div className="bg-white h-[1px] w-[100%]" />
                            <p className="text-gray-400 text-[0.8rem] font-medium">OR</p>
                            <div className="bg-white h-[1px] w-[100%]" />
                        </Flex>
                        <Flex className="items-center w-[100%] justify-center space-x-3">
                            <p className="text-gray-400 text-[0.8rem]  roboto-medium">Don't have an account? <span onClick={() => navigate('/register')} className="hover:text-[#004AB3] cursor-pointer">Sign Up</span></p>
                        </Flex>
                    </form>
                </Flex>
            </Flex>
            <Flex onClick={() => navigate('/class-code')} className="hover:-translate-y-1 ease-in-out transition duration-150 cursor-pointer rounded-[3rem]  text-gray-700 bg-[#F3F2EF] z-20 h-[3rem]  items-center w-[25rem]">
                <Flex className="w-[70%] ms-auto justify-between mr-4">
                    <p className="font-medium">I have a class code </p>
                    <IoIosArrowForward className="text-[1.6rem]" />
                </Flex>
            </Flex>
        </Flex>
    );
};

export default Login;