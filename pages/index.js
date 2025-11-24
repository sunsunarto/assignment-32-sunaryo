import React from 'react';
import Link from 'next/link';
import { Button, Typography } from 'antd';

const { Title } = Typography;

export default function Home() {
  return (
    <div style={{ padding: 40 }}>
      <Title>Welcome to Student Client Demo</Title>
      <Link href="/students-client">
        <Button type="primary">Go to Students Client Page</Button>
      </Link>
    </div>
  );
}
