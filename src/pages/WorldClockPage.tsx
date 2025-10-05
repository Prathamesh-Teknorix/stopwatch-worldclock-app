import React, { useState } from "react";
import { Typography, Select, Button, Row, Col } from "antd";
import { useClockStore } from "../store/clockStore";
import ClockCard from "../components/ClockCard";

const { Title } = Typography;
const { Option } = Select;

const countries = [
  { name: "United States", tz: "America/New_York" },
  { name: "United Kingdom", tz: "Europe/London" },
  { name: "Japan", tz: "Asia/Tokyo" },
  { name: "Australia", tz: "Australia/Sydney" },
  { name: "India", tz: "Asia/Kolkata" },
];

const WorldClockPage: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState(countries[0].name);
  const { clocks, addClock, resetClocks } = useClockStore();

  const handleAddClock = () => {
    const country = countries.find((c) => c.name === selectedCountry);
    if (country) addClock({ country: country.name, tz: country.tz });
  };

  return (
    <div style={{ padding: "20px" }}>
      <Title level={2}>World Clock</Title>

      <div style={{ marginBottom: "20px" }}>
        <Select
          value={selectedCountry}
          onChange={setSelectedCountry}
          style={{ width: 200, marginRight: "10px" }}
        >
          {countries.map((c) => (
            <Option key={c.name} value={c.name}>
              {c.name}
            </Option>
          ))}
        </Select>

        <Button
          type="primary"
          onClick={handleAddClock}
          style={{ marginRight: 10 }}
        >
          Add Time
        </Button>
        <Button danger onClick={resetClocks}>
          Reset
        </Button>
      </div>

      <Row>
        {clocks.map((clock) => (
          <Col key={clock.country}>
            <ClockCard clock={clock} />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default WorldClockPage;
