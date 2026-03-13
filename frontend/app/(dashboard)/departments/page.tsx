"use client";
import { useEffect, useRef, useState } from "react";
import { Button, Card, Form, Input, Modal, Popconfirm, Space, Table } from "antd";
import { withAuth } from "@/hoc/withAuth";
import { useStyles } from "./styles/style";
import { useDepartmentAction, useDepartmentState } from "@/providers/department-provider";
import { IDepartmentItem } from "@/providers/department-provider/context";

function DepartmentsPage() {
  const { styles } = useStyles();
  const [form] = Form.useForm();
  const [editing, setEditing] = useState<IDepartmentItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const hasLoaded = useRef(false);

  const { items, isPending } = useDepartmentState();
  const { fetchAll, create, update, remove } = useDepartmentAction();

  useEffect(() => {
    if (hasLoaded.current) return;
    hasLoaded.current = true;
    fetchAll();
  }, [fetchAll]);

  const handleCreate = () => {
    setEditing(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (record: IDepartmentItem) => {
    setEditing(record);
    form.setFieldsValue({ name: record.name, code: record.code });
    setIsModalOpen(true);
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    if (editing) {
      await update({ ...editing, ...values });
    } else {
      await create(values);
    }
    setIsModalOpen(false);
    form.resetFields();
  };

  const columns = [
    { title: "Department", dataIndex: "name", key: "name" },
    { title: "Code", dataIndex: "code", key: "code" },
    {
      title: "Actions",
      key: "actions",
      render: (_: unknown, record: IDepartmentItem) => (
        <Space>
          <Button onClick={() => handleEdit(record)}>Edit</Button>
          <Popconfirm title="Delete this department?" onConfirm={() => remove(record.id)}>
            <Button danger>Delete</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Departments</h1>
          <p className={styles.subtitle}>Organize teams and assign employees.</p>
        </div>
        <div className={styles.toolbar}>
          <Button type="primary" onClick={handleCreate}>
            New department
          </Button>
        </div>
      </div>

      <Card className={styles.card}>
        <Table
          rowKey="id"
          dataSource={items}
          columns={columns}
          loading={isPending}
          pagination={{ pageSize: 8 }}
        />
      </Card>

      <Modal
        open={isModalOpen}
        title={editing ? "Edit department" : "New department"}
        onCancel={() => setIsModalOpen(false)}
        onOk={handleSubmit}
        okText={editing ? "Save changes" : "Create department"}
        destroyOnClose
      >
        <Form form={form} layout="vertical" className={styles.formGrid}>
          <Form.Item
            label="Department name"
            name="name"
            rules={[{ required: true, message: "Department name is required." }]}
          >
            <Input placeholder="Human Resources" />
          </Form.Item>
          <Form.Item
            label="Code"
            name="code"
            rules={[{ required: true, message: "Department code is required." }]}
          >
            <Input placeholder="HR" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default withAuth(DepartmentsPage);
