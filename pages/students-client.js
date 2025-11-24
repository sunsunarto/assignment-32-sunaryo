import React, { useEffect, useState } from 'react';
import { Table, Button, Skeleton, Typography, message } from 'antd';
import axios from 'axios';

const { Title } = Typography;

export default function StudentsClient() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      // Example API: replace with your own endpoint
      const res = await axios.get('https://jsonplaceholder.typicode.com/users');
      setStudents(res.data);
    } catch (error) {
      message.error('Failed to fetch students');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Phone', dataIndex: 'phone', key: 'phone' },
  ];

  return (
    <div style={{ padding: 40 }}>
      <Title level={2}>Students Client Fetch</Title>
      <Button type="primary" onClick={fetchStudents} style={{ marginBottom: 20 }}>
        Refresh
      </Button>

      {loading ? (
        <Skeleton active paragraph={{ rows: 6 }} />
      ) : (
        <Table
          dataSource={students}
          columns={columns}
          rowKey="id"
          bordered
        />
      )}
    </div>
  );
}
