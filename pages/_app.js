import React from 'react';
import { ConfigProvider } from 'antd';
import 'antd/dist/reset.css'; // Ant Design v5 reset
import '../styles/globals.css'; // optional global styles

function MyApp({ Component, pageProps }) {
  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#1677ff' } }}>
      <Component {...pageProps} />
    </ConfigProvider>
  );
}

export default MyApp;
