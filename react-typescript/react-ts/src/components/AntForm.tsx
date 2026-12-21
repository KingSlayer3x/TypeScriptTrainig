import React from 'react';
import { Form, Input, Checkbox, Button } from 'antd';

const AntdForm: React.FC = () => {
    const handleFinish = (values: any) => {
        console.log("AntD Form values:", values);
    };

    return (
        <Form
            name='login_form'
            initialValues={{ remember: false}}
            onFinish={handleFinish}
            layout='vertical'
            style={{ maxWidth: 300}}
        >
            <Form.Item
                label="usenamer"
                name="username"
                rules={[{required: true, message: 'Please input your username'}]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                label='Password'
                name='password'
                rules={[{ required: true, message: "Please input your password!"}]}
            >
                <Input.Password />
            </Form.Item>
            <Form.Item name="remember" valuePropName='checked'>
                <Checkbox>Remember me</Checkbox>
            </Form.Item>
            <Form.Item>
                <Button type='primary' htmlType='submit'>Submit</Button>
            </Form.Item>
        </Form>
    );
};
export default AntdForm;