import { Checkbox, ConfigProvider, Flex, Input, Select } from "antd";
import { IoMdArrowDropdown, IoMdSearch } from "react-icons/io";

const AddNuggets = () => {
    // const nuggets
    return (
        <Flex className="flex-col w-[100%] space-y-2">
            <p className="text-[#0BACFE] roboto-semibold text-[1.2rem]">Add Nuggets</p>
            <Flex className="w-[100%] flex-col space-y-4">
                <Flex className="w-[100%] space-x-4">
                    <Flex className="flex-col space-y-1 w-[34%]">
                        <p className="roboto-medium">Course</p>
                        <ConfigProvider theme={{
                            components: {
                                Select: {
                                }
                            }
                        }}>
                            <Select
                                defaultValue="All"
                                // onChange={handleChange}
                                options={[
                                    { value: 'jack', label: 'Jack' },
                                    { value: 'lucy', label: 'Lucy' },
                                    { value: 'Yiminghe', label: 'yiminghe' },
                                    { value: 'disabled', label: 'Disabled', disabled: true },
                                ]}
                                className="roboto-medium"
                                suffixIcon={<IoMdArrowDropdown className="text-[1.3rem]" />}
                            />
                        </ConfigProvider>
                    </Flex>
                    <Flex className="flex-col space-y-1 w-[34%]">
                        <p className="roboto-medium">Strand</p>
                        <ConfigProvider theme={{
                            components: {
                                Select: {
                                }
                            }
                        }}>
                            <Select
                                defaultValue="All"
                                // onChange={handleChange}
                                options={[
                                    { value: 'jack', label: 'Jack' },
                                    { value: 'lucy', label: 'Lucy' },
                                    { value: 'Yiminghe', label: 'yiminghe' },
                                    { value: 'disabled', label: 'Disabled', disabled: true },
                                ]}
                                className="roboto-medium"
                                suffixIcon={<IoMdArrowDropdown className="text-[1.3rem]" />}
                            />
                        </ConfigProvider>
                    </Flex>
                    <Flex className="flex-col space-y-1 w-[34%]">
                        <p className="roboto-medium">Nugget Name</p>
                        <ConfigProvider theme={{
                            components: {
                                Input: {
                                    borderRadius: 20
                                }
                            }
                        }}>
                            <Input className="" suffix={<IoMdSearch className="text-white text-[1.3rem] rounded-full p-[2px] bg-gray-300 " />} />
                        </ConfigProvider>
                    </Flex>
                </Flex>
                <Flex className="flex-col bg-white space-y-3 rounded-xl p-5 shadow">
                    <Flex className="roboto-semibold text-gray-400 pl-7">
                        <p className="w-[20rem]">NUGGET NAME</p>
                        <p>STRAND</p>
                    </Flex>
                    <Flex className="flex-col space-y-2 roboto-medium">
                        <Flex className="bg-gray-100 p-2">
                            <Flex className="w-[20rem] space-x-2 items-center">
                                <Checkbox />
                                <p>Finding Percentages 1(Calculator)</p>
                            </Flex>
                            <p>Percentages Calculator</p>
                        </Flex>
                        <Flex className="p-2">
                            <Flex className="w-[20rem] space-x-2 items-center">
                                <Checkbox />
                                <p>Finding Percentages 1(Calculator)</p>
                            </Flex>
                            <p>Percentages Calculator</p>
                        </Flex>
                        <Flex className="bg-gray-100 p-2">
                            <Flex className="w-[20rem] space-x-2 items-center">
                                <Checkbox />
                                <p>Finding Percentages 1(Calculator)</p>
                            </Flex>
                            <p>Percentages Calculator</p>
                        </Flex>
                        <Flex className="p-2">
                            <Flex className="w-[20rem] space-x-2 items-center">
                                <Checkbox />
                                <p>Finding Percentages 1(Calculator)</p>
                            </Flex>
                            <p>Percentages Calculator</p>
                        </Flex>
                        <Flex className="bg-gray-100 p-2">
                            <Flex className="w-[20rem] space-x-2 items-center">
                                <Checkbox />
                                <p>Finding Percentages 1(Calculator)</p>
                            </Flex>
                            <p>Percentages Calculator</p>
                        </Flex>
                        <Flex className="p-2">
                            <Flex className="w-[20rem] space-x-2 items-center">
                                <Checkbox />
                                <p>Finding Percentages 1(Calculator)</p>
                            </Flex>
                            <p>Percentages Calculator</p>
                        </Flex>
                        <Flex className="bg-gray-100 p-2">
                            <Flex className="w-[20rem] space-x-2 items-center">
                                <Checkbox />
                                <p>Finding Percentages 1(Calculator)</p>
                            </Flex>
                            <p>Percentages Calculator</p>
                        </Flex>
                    </Flex>
                </Flex>
                <Flex className="pt-4 w-[100%] justify-end space-x-4">
                    <button className="bg-gray-400 text-white rounded-full px-5 py-1 ">CANCEL</button>
                    <button  className="hover:bg-[#E2004F] bg-[#E2004F]/40 px-5 py-1 text-white rounded-full">Add</button>
                </Flex>
            </Flex>
        </Flex>
    );
};

export default AddNuggets;