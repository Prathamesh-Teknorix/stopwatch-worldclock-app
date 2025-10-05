import React from "react";
import { Layout as AntLayout, Typography } from "antd";

const { Header, Content } = AntLayout;
const { Title } = Typography;

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <AntLayout style={{ minHeight: "100vh", width: "100vw" }}>
      <Header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Title
          level={4}
          style={{
            color: "white",
            margin: 0,
            fontWeight: 600,
          }}
        >
          TimeKeeper
        </Title>
      </Header>
      <Content style={{ padding: "20px" }}>{children}</Content>
    </AntLayout>
  );
};

export default Layout;
