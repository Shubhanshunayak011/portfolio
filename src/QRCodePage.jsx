import React from "react";
import { QRCode } from "antd";

const QRCodePage = () => {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <h2>Portfolio QR Code</h2>

      <QRCode
        value="http://10.182.113.230:3000"
        size={300}
      />
    </div>
  );
};

export default QRCodePage;