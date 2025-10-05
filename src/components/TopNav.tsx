import React from "react";
import { Menu } from "antd";
import { Link, useLocation } from "react-router-dom";

const TopNav: React.FC = () => {
  const location = useLocation();

  return (
    <Menu mode="horizontal" selectedKeys={[location.pathname]}>
      <Menu.Item key="/stopwatch">
        <Link to="/stopwatch">Stopwatch</Link>
      </Menu.Item>
      <Menu.Item key="/world-clock">
        <Link to="/world-clock">World Clock</Link>
      </Menu.Item>
    </Menu>
  );
};

export default TopNav;
