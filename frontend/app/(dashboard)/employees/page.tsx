"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button, Card, Form, Input, Modal, Popconfirm, Select, Space, Table } from "antd";
import { withAuth } from "@/hoc/withAuth";
import { useStyles } from "./styles/style";
import { useEmployeeAction, useEmployeeState } from "@/providers/employee-provider";
import { useDepartmentAction, useDepartmentState } from "@/providers/department-provider";
import { IEmployeeItem } from "@/providers/employee-provider/context";
import { useUserAction, useUserState } from "@/providers/user-provider";

function EmployeesPage() {
  const { styles } = useStyles();
  const [form] = Form.useForm();
  const [editing, setEditing] = useState<IEmployeeItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const hasLoaded = useRef(false);

  const { items, isPending } = useEmployeeState();
  const { fetchAll, create, update, remove } = useEmployeeAction();
  const { items: departments } = useDepartmentState();
  const { fetchAll: fetchDepartments } = useDepartmentAction();
  const { items: users, isPending: isUsersLoading } = useUserState();
  const { fetchAll: fetchUsers } = useUserAction();

  useEffect(() => {
    if (hasLoaded.current) return;
    hasLoaded.current = true;
    fetchAll();
    fetchDepartments();
    fetchUsers();
  }, [fetchAll, fetchDepartments, fetchUsers]);

  const departmentOptions = useMemo(
    () => departments.map((dept) => ({ label: dept.name, value: dept.id })),
    [departments]
  );

  const availableUsers = useMemo(() => {
    const existing = new Set(items.map((employee) => employee.userId));
    return users.filter((user) => !existing.has(String(user.id)));
  }, [items, users]);

  const userOptions = useMemo(
    () =>
      availableUsers.map((user) => ({
        label: user.fullName || `${user.name} ${user.surname}`,
        value: String(user.id),
      })),
    [availableUsers]
  );

  const handleCreate = () => {
    setEditing(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (record: IEmployeeItem) => {
    setEditing(record);
    form.setFieldsValue({
      employeeNumber: record.employeeNumber,
      name: record.name,
      jobTitle: record.jobTitle,
      departmentId: record.departmentId,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    if (editing) {
      await update({
        ...editing,
        ...values,
        departmentId: values.departmentId,
      });
    } else {
      await create(values);
    }
    setIsModalOpen(false);
    form.resetFields();
  };

  const columns = [
    {
      title: "Employee #",
      dataIndex: "employeeNumber",
      key: "employeeNumber",
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Job Title",
      dataIndex: "jobTitle",
      key: "jobTitle",
    },
    {
      title: "Department",
      dataIndex: "departmentId",
      key: "departmentId",
      render: (_: string, record: IEmployeeItem) =>
        record.department?.name ||
        departments.find((dept) => dept.id === record.departmentId)?.name ||
        "—",
    },
    {
      title: "Annual Leave",
      dataIndex: "annualLeaveBalance",
      key: "annualLeaveBalance",
    },
    {
      title: "Sick Leave",
      dataIndex: "sickLeaveBalance",
      key: "sickLeaveBalance",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: unknown, record: IEmployeeItem) => (
        <Space>
          <Button onClick={() => handleEdit(record)}>Edit</Button>
          <Popconfirm title="Delete this employee?" onConfirm={() => remove(record.id)}>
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
          <h1 className={styles.title}>Employees</h1>
          <p className={styles.subtitle}>Manage employee profiles and departments.</p>
        </div>
        <div className={styles.toolbar}>
          <Button type="primary" onClick={handleCreate}>
            New employee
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
        title={editing ? "Edit employee" : "New employee"}
        onCancel={() => setIsModalOpen(false)}
        onOk={handleSubmit}
        okText={editing ? "Save changes" : "Create employee"}
        destroyOnClose
      >
        <Form form={form} layout="vertical" className={styles.formGrid}>
          {!editing && (
            <Form.Item
              label="User"
              name="userId"
              rules={[{ required: true, message: "User is required." }]}
            >
              <Select
                placeholder="Select user"
                options={userOptions}
                showSearch
                optionFilterProp="label"
                loading={isUsersLoading}
              />
            </Form.Item>
          )}
          <Form.Item
            label="Employee number"
            name="employeeNumber"
            rules={[{ required: true, message: "Employee number is required." }]}
          >
            <Input placeholder="EMP-0001" />
          </Form.Item>
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Name is required." }]}
          >
            <Input placeholder="Full name" />
          </Form.Item>
          <Form.Item
            label="Job title"
            name="jobTitle"
            rules={[{ required: true, message: "Job title is required." }]}
          >
            <Input placeholder="HR Officer" />
          </Form.Item>
          <Form.Item
            label="Department"
            name="departmentId"
            rules={[{ required: true, message: "Department is required." }]}
          >
            <Select
              placeholder="Select department"
              options={departmentOptions}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default withAuth(EmployeesPage);
