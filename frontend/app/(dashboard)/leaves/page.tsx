"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  Modal,
  Popconfirm,
  Select,
  Space,
  Table,
} from "antd";
import { withAuth } from "@/hoc/withAuth";
import { useStyles } from "./styles/style";
import { useLeaveAction, useLeaveState } from "@/providers/leave-provider";
import { useEmployeeAction, useEmployeeState } from "@/providers/employee-provider";
import { ILeaveRequestItem } from "@/providers/leave-provider/context";

function LeavesPage() {
  const { styles } = useStyles();
  const [createForm] = Form.useForm();
  const [reviewForm] = Form.useForm();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [reviewing, setReviewing] = useState<ILeaveRequestItem | null>(null);
  const hasLoaded = useRef(false);

  const { items, isPending } = useLeaveState();
  const { fetchAll, create, update, remove } = useLeaveAction();
  const { items: employees } = useEmployeeState();
  const { fetchAll: fetchEmployees } = useEmployeeAction();

  useEffect(() => {
    if (hasLoaded.current) return;
    hasLoaded.current = true;
    fetchAll();
    fetchEmployees();
  }, [fetchAll, fetchEmployees]);

  const employeeOptions = useMemo(
    () =>
      employees.map((employee) => ({
        label: `${employee.name} (${employee.employeeNumber})`,
        value: employee.id,
      })),
    [employees]
  );

  const formatDate = (value?: string) => {
    if (!value) return "—";
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return value;
    return parsed.toLocaleDateString();
  };

  const handleCreate = () => {
    createForm.resetFields();
    setIsCreateOpen(true);
  };

  const handleReview = (record: ILeaveRequestItem) => {
    setReviewing(record);
    reviewForm.setFieldsValue({
      managerComment: record.managerComment || "",
      approvedByUserId: record.approvedByUserId || "",
    });
    setIsReviewOpen(true);
  };

  const handleCreateSubmit = async () => {
    const values = await createForm.validateFields();
    await create(values);
    setIsCreateOpen(false);
    createForm.resetFields();
  };

  const handleReviewSubmit = async () => {
    const values = await reviewForm.validateFields();
    if (!reviewing) return;
    await update({
      id: reviewing.id,
      managerComment: values.managerComment || null,
      approvedByUserId: values.approvedByUserId || null,
    });
    setIsReviewOpen(false);
    setReviewing(null);
    reviewForm.resetFields();
  };

  const columns = [
    {
      title: "Employee",
      dataIndex: "employeeId",
      key: "employeeId",
      render: (_: string, record: ILeaveRequestItem) =>
        record.employee?.name ||
        employees.find((employee) => employee.id === record.employeeId)?.name ||
        "—",
    },
    {
      title: "Start",
      dataIndex: "startDate",
      key: "startDate",
      render: (value: string) => formatDate(value),
    },
    {
      title: "End",
      dataIndex: "endDate",
      key: "endDate",
      render: (value: string) => formatDate(value),
    },
    {
      title: "Reason",
      dataIndex: "reason",
      key: "reason",
    },
    {
      title: "Manager Comment",
      dataIndex: "managerComment",
      key: "managerComment",
      render: (value: string | null) => value || "—",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: unknown, record: ILeaveRequestItem) => (
        <Space>
          <Button onClick={() => handleReview(record)}>Review</Button>
          <Popconfirm title="Delete this leave request?" onConfirm={() => remove(record.id)}>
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
          <h1 className={styles.title}>Leave Requests</h1>
          <p className={styles.subtitle}>Create and review employee leave requests.</p>
        </div>
        <div className={styles.toolbar}>
          <Button type="primary" onClick={handleCreate}>
            New request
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
        open={isCreateOpen}
        title="New leave request"
        onCancel={() => setIsCreateOpen(false)}
        onOk={handleCreateSubmit}
        okText="Create request"
        destroyOnClose
      >
        <Form form={createForm} layout="vertical" className={styles.formGrid}>
          <Form.Item
            label="Employee"
            name="employeeId"
            rules={[{ required: true, message: "Employee is required." }]}
          >
            <Select
              placeholder="Select employee"
              options={employeeOptions}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
          <div className={styles.dateRange}>
            <Form.Item
              label="Start date"
              name="startDate"
              rules={[{ required: true, message: "Start date is required." }]}
            >
              <Input type="date" />
            </Form.Item>
            <Form.Item
              label="End date"
              name="endDate"
              rules={[{ required: true, message: "End date is required." }]}
            >
              <Input type="date" />
            </Form.Item>
          </div>
          <Form.Item
            label="Reason"
            name="reason"
            rules={[{ required: true, message: "Reason is required." }]}
          >
            <Input.TextArea rows={4} placeholder="Reason for leave" />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        open={isReviewOpen}
        title="Review leave request"
        onCancel={() => setIsReviewOpen(false)}
        onOk={handleReviewSubmit}
        okText="Save review"
        destroyOnClose
      >
        <Form form={reviewForm} layout="vertical" className={styles.formGrid}>
          <Form.Item label="Manager comment" name="managerComment">
            <Input.TextArea rows={4} placeholder="Optional comment" />
          </Form.Item>
          <Form.Item label="Approved by user ID" name="approvedByUserId">
            <Input placeholder="User ID (optional)" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default withAuth(LeavesPage);
