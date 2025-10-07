import { Checkbox, ConfigProvider, Flex, Input } from "antd";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { IoIosArrowForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useRegister } from "../../services/useAuth";

const Register = () => {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm();
    const { mutate } = useRegister();
    const [showPassword, setShowPassword] = useState(false);
    const onSubmit = (data) => {
        const userdata = {
            ...data,
            roleName: "STUDENT",
            actorType: "INDIVIDUAL"
        };
        mutate(userdata)
        console.log(userdata)
        // localStorage.setItem('user', data?.username)
        // if (data?.username === "Parent") {
        //     navigate("/parent-dashboard");
        // } else if (data?.username === "Teacher") {
        //     navigate("/teacher-dashboard");
        // } else if (data?.username === "Organization") {
        //     navigate("/organization-dashboard");
        // } else {
        //     navigate("/path");
        // }
    }
    return (
        <Flex className="space-y-5 flex-col bg-[url('./login.jpg')] w-[100%] justify-center items-center relative bg-cover min-h-screen">
            <div className="bg-[url('./bg-login.png')] z-10 w-[100%] min-h-screen absolute" />
            <Flex className="flex-col rounded-[3rem] bg-[#F3F2EF]  p-7 z-20 min-h-[80%] w-[25rem]">
                <Flex className="flex-col items-center justify-evenly w-[100%]">
                    {/* <img src="./guba2g.png" alt="logo" className="h-[4rem] mb-5" /> */}
                    <img src="./logo.png" alt="login" className="h-[4rem] " />
                    <p className="roboto-medium text-[1.3rem] text-center">Create Your Student Account</p>
                    {/* <p className="text-center roboto-normal text-[0.85rem]">Set up your account to create your learner profiles and get started with your free trial.</p> */}
                </Flex>
                <Flex>
                    <div className="bg-white h-[1px] w-[100%]" />
                </Flex>
                <Flex>
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-2 w-[100%] mt-5">
                        <Flex className="flex-col space-y-1 w-[100%]">
                            <p className="font-medium text-[0.86rem]">Username</p>
                            <Controller
                                name="username"
                                control={control}
                                rules={{ required: 'username is required' }}
                                render={({ field }) => <Input {...field} size="small" className="  h-[2.4rem]  backdrop-blur-lg font-semibold  rounded-lg" />}
                            />
                            {errors.username && <p className="text-[#ff0000] roboto-normal">{errors.username.message}</p>}
                        </Flex>
                        <Flex className="flex-col space-y-1 w-[100%]">
                            <p className="font-medium text-[0.86rem]">Full Name</p>
                            <Controller
                                name="name"
                                control={control}
                                rules={{ required: 'name is required' }}
                                render={({ field }) => <Input {...field} size="small" className="  h-[2.4rem]  backdrop-blur-lg font-semibold  rounded-lg" />}
                            />
                            {errors.name && <p className="text-[#ff0000] roboto-normal">{errors.name.message}</p>}
                        </Flex>
                        <Flex className="flex-col space-y-1 w-[100%]">
                            <p className="font-medium text-[0.86rem]">Email</p>
                            <Controller
                                name="email"
                                control={control}
                                rules={{ required: 'email is required' }}
                                render={({ field }) => <Input {...field} size="small" className="  h-[2.4rem]  backdrop-blur-lg font-semibold  rounded-lg" />}
                            />
                            {errors.email && <p className="text-[#ff0000] roboto-normal">{errors.email.message}</p>}
                        </Flex>
                        <Flex className="flex-col space-y-1 w-[100%]">
                            <p className="font-medium text-[0.86rem]">Password</p>
                            <Controller
                                name="password"
                                control={control}
                                rules={{
                                    required: "Password is required",
                                    minLength: {
                                        value: 10,
                                        message: "Password must be at least 10 characters long",
                                    },
                                    pattern: {
                                        value: /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+\-={}[\]|\\:;"'<>,.?/~`]).{10,}$/,
                                        message:
                                            "Password must contain at least one letter, one number, and one special character",
                                    },
                                }}
                                render={({ field }) => <Input {...field} size="small" type={showPassword ? 'text' : 'password'} className="  h-[2.4rem]  backdrop-blur-lg font-semibold  rounded-lg" />}
                            />
                            {errors.password && <p className="text-[#ff0000] roboto-normal">{errors.password.message}</p>}
                        </Flex>
                        <Flex className="flex-col  space-y-1 w-[100%]">
                            <Flex className="w-[100%] justify-between">
                                <p className="font-medium text-[0.86rem]">Confirm Password</p>
                            </Flex>
                            <ConfigProvider theme={{
                                components: {
                                    Input: {
                                        borderRadiusLG: '10px',
                                    }
                                }
                            }}>
                                <Controller
                                    name="confirm"
                                    // defaultValue={names ? names : ''}
                                    control={control}
                                    rules={{
                                        required: 'Confirm password is required',
                                        validate: (value) =>
                                            value === control._formValues.password ||
                                            'Passwords do not match',
                                    }}
                                    render={({ field }) => <Input {...field} size="small" type={showPassword ? 'text' : 'password'} className="h-[2.4rem] backdrop-blur-lg   font-semibold  rounded-lg" />}
                                />
                                {errors?.confirm && <p className="text-[#ff0000] roboto-normal">{errors?.confirm?.message}</p>}
                            </ConfigProvider>
                            <Checkbox onClick={() => setShowPassword(!showPassword)} className="pt-2 ">Show password</Checkbox>
                        </Flex>
                        <button type="submit" className="bg-[#004AB3] text-white p-2 rounded-3xl">SIGN UP</button>
                        <Flex className="items-center w-[100%] justify-center space-x-3">
                            <p className="text-gray-400 text-[0.8rem]  roboto-medium">Already have an account? <span onClick={() => navigate('/login')} className="hover:text-[#004AB3] cursor-pointer">Sign In</span></p>
                        </Flex>
                    </form>
                </Flex>
            </Flex>
        </Flex>
    );
};

export default Register;