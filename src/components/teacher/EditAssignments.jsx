import { ConfigProvider, DatePicker, Flex, Input, Select, TimePicker } from "antd";
import { useForm } from "react-hook-form";

const EditAssignments = () => {
    const { register, handleSubmit } = useForm();
    const onSubmit = (data) => {
        console.log(data)
    }
    const format = 'HH:mm';
    return (
        <Flex className="flex-col w-[100%]  space-y-4">
            <p className="text-[#0BACFE] roboto-semibold text-[1.2rem]">Edit Assignment</p>
            <Flex className="w-[100%]">
                <form onSubmit={handleSubmit} className="space-y-3 w-[100%] flex-col">
                    <Flex className="flex-col space-y-1">
                        <p className="roboto-medium">Name</p>
                        <Input className="w-[100%]" />
                    </Flex>
                    <Flex className="flex-col space-y-1">
                        <p className="roboto-medium">Instructions</p>
                        <Input />
                    </Flex>
                    <Flex className="flex-col space-y-1">
                        <p className="roboto-medium">Subject</p>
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
                            />
                        </ConfigProvider>
                    </Flex>
                    <Flex className="space-x-4 w-[100%]">
                        <Flex className="flex-col space-y-1 w-[50%]">
                            <p className="roboto-medium">Late Submission</p>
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
                                />
                            </ConfigProvider>
                        </Flex>
                        <Flex className="flex-col space-y-1 w-[50%]">
                            <p className="roboto-medium">Multiple Attempts</p>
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
                                />
                            </ConfigProvider>
                        </Flex>
                    </Flex>
                    <Flex className="space-x-4 w-[100%]">
                        <Flex className="flex-col space-y-1 w-[50%]">
                            <p className="roboto-medium">Start Date</p>
                            <DatePicker />
                        </Flex>
                        <Flex className="flex-col space-y-1 w-[50%]">
                            <p className="roboto-medium">Start Time</p>
                            <TimePicker format={format}/>
                        </Flex>
                    </Flex>
                    <Flex className="space-x-4 w-[100%]">
                        <Flex className="flex-col space-y-1 w-[50%]">
                            <p className="roboto-medium">Due Date</p>
                            <DatePicker />
                        </Flex>
                        <Flex className="flex-col space-y-1 w-[50%]">
                            <p className="roboto-medium">Due Time</p>
                            <TimePicker format={format}/>
                        </Flex>
                    </Flex>
                    <Flex className="pt-4 w-[100%] justify-end space-x-4">
                        <button className="bg-gray-400 text-white rounded-full px-5 py-1 ">CANCEL</button>
                        <button type="submit" className="hover:bg-[#E2004F] bg-[#E2004F]/40 px-5 py-1 text-white rounded-full">Apply</button>
                    </Flex>
                </form>
            </Flex>
        </Flex>
    );
};

export default EditAssignments;