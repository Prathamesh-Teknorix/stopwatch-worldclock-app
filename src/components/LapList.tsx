import React, { useState } from "react";
import { Table, Button, Pagination } from "antd";
import { useStopwatchStore } from "../store/stopwatchStore";

const LapList: React.FC = () => {
  const { laps, deleteLap } = useStopwatchStore();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  const paginatedLaps = laps.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const columns = [
    { title: "Lap", dataIndex: "id", key: "id" },
    { title: "Time", dataIndex: "time", key: "time" },
    {
      title: "Action",
      key: "action",
      render: (_: unknown, record: { id: number; time: string }) => (
        <Button danger onClick={() => deleteLap(record.id)}>
          Delete
        </Button>
      ),
    },
  ];

  return (
    <div style={{ marginTop: "20px" }}>
      <Table
        dataSource={paginatedLaps}
        columns={columns}
        pagination={false}
        rowKey="id"
      />
      {laps.length > pageSize && (
        <Pagination
          current={currentPage}
          pageSize={pageSize}
          total={laps.length}
          onChange={(page) => setCurrentPage(page)}
          style={{ marginTop: "10px", textAlign: "right" }}
        />
      )}
    </div>
  );
};

export default LapList;
