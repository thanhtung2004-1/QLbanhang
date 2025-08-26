import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { AuthProvider } from "./contexts/AuthContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductDetail from "./pages/ProductDetail";
import Orders from "./pages/Orders";
import ProductManager from "./Admin/ProductManager";
import UserManagement from "./Admin/UserManagement";
import EditUser from "./Admin/EditUser";
import OrderManager from "./Admin/OrderManager"; //
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import ProtectedRoute from "./components/ProtectedRoute";
import "./styles/global.css";


const App = () => {
  return (
      <AuthProvider>
        <Router>
          <Navbar />
          <div className="app-container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/product/:id" element={<ProductDetail />} />

              <Route
                  path="/cart"
                  element={
                    <ProtectedRoute>
                      <Cart />
                    </ProtectedRoute>
                  }
              />

              <Route
                  path="/orders"
                  element={
                    <ProtectedRoute>
                      <Orders />
                    </ProtectedRoute>
                  }
              />

              <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
              />

              <Route
                  path="/admin/products"
                  element={
                    <ProtectedRoute roles={["admin"]}>
                      <ProductManager />
                    </ProtectedRoute>
                  }
              />


              <Route
                  path="/admin/users"
                  element={
                    <ProtectedRoute roles={["admin"]}>
                      <UserManagement />
                    </ProtectedRoute>
                  }
              />


              <Route
                  path="/admin/users/edit/:id"
                  element={
                    <ProtectedRoute roles={["admin"]}>
                      <EditUser />
                    </ProtectedRoute>
                  }
              />
            

              <Route
                  path="/admin/orders"
                  element={
                    <ProtectedRoute roles={["admin"]}>
                      <OrderManager />
                    </ProtectedRoute>
                  }
              />
    
            </Routes>
          </div>
        </Router>
      </AuthProvider>
  );
};

export default App;
