import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addWaiter, reset } from "./waiterSlice"
import { Table, Button, InputNumber, Form, Input, Typography } from "antd";

const { Title } = Typography;

function App() {
  const dispatch = useDispatch();
  const waiters = useSelector((state) => state.waiters.waiters);
  const totalWageBill = useSelector((state) => state.waiters.totalWageBill);

  const [form] = Form.useForm();


  const onFinish = (values) => {
    dispatch(addWaiter(values));
    form.resetFields();
  };

 

  const columns = [
    { title: "Waiter Name", dataIndex: "name", key: "name" },
    { title: "Customers", dataIndex: "customers", key: "customers" },
    { title: "Mistakes", dataIndex: "mistakes", key: "mistakes" },
    {
      title: "Adjusted Customers",
      dataIndex: "adjustedCustomers",
      key: "adjustedCustomers",
    },
    { title: "Wage (UGX)", dataIndex: "wage", key: "wage" },
  ];

  return (
    <div style={{ maxWidth: 800, margin: "50px auto" }}>
      <Title level={2}> Waiter Wage System</Title>

      <Form
        form={form}
        layout="inline"
        onFinish={onFinish}
        style={{ marginBottom: 20 }}
      >
        <Form.Item
          name="name"
          rules={[{ required: true, message: "Enter waiter name" }]}
        >
          <Input placeholder="Waiter Name" />
        </Form.Item>

        <Form.Item
          name="customers"
          rules={[{ required: true, message: "Enter customers served" }]}
        >
          <InputNumber placeholder="Customers" />
        </Form.Item>

        <Form.Item
          name="mistakes"
          rules={[{ required: true, message: "Enter mistakes" }]}
        >
          <InputNumber placeholder="Mistakes" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Add Waiter
          </Button>
        </Form.Item>

        <Form.Item>
          <Button danger onClick={() => dispatch(reset())}>
            Reset
          </Button>
        </Form.Item>
      </Form>

      <Table
        dataSource={waiters.map((w, index) => ({ key: index, ...w }))}
        columns={columns}
        pagination={false}
      />

      <Title level={3} style={{ marginTop: 20 }}>
        Total Wage Bill: UGX {totalWageBill.toLocaleString()}
      </Title>
    </div>
  );
}

export default App;



