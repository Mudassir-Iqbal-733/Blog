import React, { useContext, useState } from "react";
import { Button, Form, Input, Select, Upload, Card, Typography } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const { Option } = Select;
const { Title } = Typography;

const CreatePost = () => {
  const [form] = Form.useForm();
  const authCtx = useContext(AuthContext);
  const [fileList, setFileList] = useState([]);
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  // Submit handler
  const onFinish = (values) => {
    const formdata = new FormData();
    formdata.append("title", values.title);
    formdata.append("excerpt", values.excerpt);
    formdata.append("content", content);
    formdata.append("readingTime", values.readingTime);
    formdata.append("category", values.category);
    if (fileList.length > 0) {
      formdata.append("image", fileList[0].originFileObj);
    }

    axios
      .post("http://localhost:3000/web/posts/create", formdata, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${authCtx.token}`
        },
      })
      .then((res) => {
        console.log(res.data);
        navigate("/");
      })
      .catch((err) => {
        console.log(err.response?.data);
        if (err.response?.status === 401) {
          authCtx.logout();
          navigate("/");
        }
      });
  };

  // Image select
  const onImageSelect = ({ fileList }) => {
    setFileList(fileList);
  };

  return (
    <div className="flex justify-center items-start min-h-screen bg-gray-100 px-2 sm:px-6 py-6">
  <Card
    title={<Title level={3} className="text-center">Create New Post</Title>}
    className="shadow-lg w-full max-w-lg sm:max-w-xl lg:max-w-2xl"
    style={{ borderRadius: 12 }}
  >
    <Form
      form={form}
      name="create-post"
      layout="vertical"
      onFinish={onFinish}
    >
      {/* Title */}
      <Form.Item
        name="title"
        label="Post Title"
        rules={[{ required: true, message: "Please enter a title" }]}
      >
        <Input placeholder="Enter your post title" />
      </Form.Item>

      {/* Excerpt */}
      <Form.Item
        name="excerpt"
        label="Post Excerpt"
        rules={[{ required: true, message: "Please enter an excerpt" }]}
      >
        <Input.TextArea
          rows={2}
          placeholder="Write a short summary of your post"
        />
      </Form.Item>

      {/* Content */}
      <Form.Item label="Post Content" required>
        <ReactQuill
          theme="snow"
          value={content}
          onChange={setContent}
          style={{ height: "180px", marginBottom: "20px" }}
        />
      </Form.Item>

      {/* Reading Time */}
      <Form.Item
        name="readingTime"
        label="Reading Time (minutes)"
        rules={[{ required: true, message: "Please enter reading time" }]}
      >
        <Input placeholder="e.g. 5" type="number" />
      </Form.Item>

      {/* Category */}
      <Form.Item
        name="category"
        label="Category"
        rules={[{ required: true, message: "Please select a category" }]}
      >
        <Select placeholder="Select a category">
          <Option value="tech">Tech</Option>
          <Option value="lifestyle">Lifestyle</Option>
          <Option value="travel">Travel</Option>
          <Option value="food">Food</Option>
          <Option value="entertainment">Entertainment</Option>
        </Select>
      </Form.Item>

      {/* Image Upload */}
      <Form.Item label="Upload Image">
        <Upload
          onChange={onImageSelect}
          beforeUpload={() => false}
          maxCount={1}
          fileList={fileList}
        >
          <Button icon={<UploadOutlined />}>Click to Upload</Button>
        </Upload>
      </Form.Item>

      {/* Submit */}
      <Form.Item style={{ marginTop: "20px" }}>
        <Button
          type="primary"
          htmlType="submit"
          block
          style={{ backgroundColor: "#10B981", borderColor: "#10B981" }}
        >
          Publish Post
        </Button>
      </Form.Item>
    </Form>
  </Card>
</div>


  );
};

export default CreatePost;
