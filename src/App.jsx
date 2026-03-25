import React, { useState } from 'react';
import { PlusOutlined } from '@ant-design/icons';
import {
  Button,
  Cascader,
  Checkbox,
  ColorPicker,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Mentions,
  Radio,
  Rate,
  Select,
  Slider,
  Switch,
  Transfer,
  Tree,
  TreeSelect,
  Upload,
} from 'antd';

const { RangePicker } = DatePicker;
const { TextArea } = Input;

const normFile = (e) => {
  if (Array.isArray(e)) return e;
  return e?.fileList;
};

function App() {
  const [componentDisabled, setComponentDisabled] = useState(false);
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log("FORM VALUES:", values);
  };

  return (
    <>
      <Checkbox
        checked={componentDisabled}
        onChange={(e) => setComponentDisabled(e.target.checked)}
      >
        Form disabled
      </Checkbox>

      <Form
        form={form}
        onFinish={onFinish}
        labelCol={{ span: 4 }}
        wrapperCol={{ span: 14 }}
        layout="horizontal"
        disabled={componentDisabled}
        style={{ maxWidth: 600 }}
        initialValues={{
          checkbox: true,
          input: "Hello",
          select: "demo",
          switch: true,
          rate: 3,
        }}
      >
        <Form.Item label="Checkbox" name="checkbox" valuePropName="checked">
          <Checkbox>Checkbox</Checkbox>
        </Form.Item>

        <Form.Item label="Radio" name="radio">
          <Radio.Group>
            <Radio value="apple">Apple</Radio>
            <Radio value="pear">Pear</Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item label="Input" name="input">
          <Input />
        </Form.Item>

        <Form.Item label="Select" name="select">
          <Select options={[{ label: 'Demo', value: 'demo' }]} />
        </Form.Item>

        <Form.Item label="TreeSelect" name="tree">
          <TreeSelect
            treeData={[
              { title: 'Light', value: 'light', children: [{ title: 'Bamboo', value: 'bamboo' }] },
            ]}
          />
        </Form.Item>

        <Form.Item label="Cascader" name="cascader">
          <Cascader
            options={[
              {
                value: 'zhejiang',
                label: 'Zhejiang',
                children: [{ value: 'hangzhou', label: 'Hangzhou' }],
              },
            ]}
          />
        </Form.Item>

        <Form.Item label="DatePicker" name="date">
          <DatePicker />
        </Form.Item>

        <Form.Item label="RangePicker" name="range">
          <RangePicker />
        </Form.Item>

        <Form.Item label="InputNumber" name="number">
          <InputNumber />
        </Form.Item>

        <Form.Item label="TextArea" name="text">
          <TextArea rows={4} />
        </Form.Item>

        <Form.Item label="Switch" name="switch" valuePropName="checked">
          <Switch />
        </Form.Item>

        <Form.Item label="Upload" name="upload" valuePropName="fileList" getValueFromEvent={normFile}>
          <Upload action="/upload.do" listType="picture-card">
            <button type="button">
              <PlusOutlined />
              <div>Upload</div>
            </button>
          </Upload>
        </Form.Item>

        <Form.Item label="Slider" name="slider">
          <Slider />
        </Form.Item>

        <Form.Item label="ColorPicker" name="color">
          <ColorPicker />
        </Form.Item>

        <Form.Item label="Rate" name="rate">
          <Rate />
        </Form.Item>

        <Form.Item label="Mentions" name="mentions">
          <Mentions />
        </Form.Item>

        <Form.Item label="Transfer" name="transfer">
          <Transfer
            dataSource={Array.from({ length: 10 }, (_, i) => ({
              key: i.toString(),
              title: `Item ${i + 1}`,
            }))}
            targetKeys={['1', '3']}
            render={(item) => item.title}
          />
        </Form.Item>

        <Form.Item label="Tree" name="treeCheck">
          <Tree
            checkable
            treeData={[
              {
                title: 'Parent',
                key: '0',
                children: [{ title: 'Child', key: '0-0' }],
              },
            ]}
          />
        </Form.Item>

        <Form.Item label=" ">
          <Button type="primary" htmlType="submit">
            Submit
          </Button>

          <Button
            style={{ marginLeft: 10 }}
            onClick={() => console.log(form.getFieldsValue())}
          >
            Get Values
          </Button>
        </Form.Item>
      </Form>
    </>
  );
}

export default App;