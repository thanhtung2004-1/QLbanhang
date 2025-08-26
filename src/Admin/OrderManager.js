import React from "react";
import AdminLayout from "../components/AdminLayout";
import Orders from "../pages/Orders";

const OrderManager = () => {
  return (
    <AdminLayout title="Quản lý đơn hàng">
      <div className="admin-container">
        <Orders />
      </div>
    </AdminLayout>
  );
};

export default OrderManager;
