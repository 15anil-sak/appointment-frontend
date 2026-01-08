import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


import Header from "./components/Header";
import Footer from "./components/Footer";

// ================= PUBLIC PAGES =================
import Home from "./pages/Home";
import DoctorServices from "./pages/DoctorService";
import Contact from "./pages/Contact";
import BlogPage from "./pages/BlogPage";
import BookAppointment from "./pages/BookAppointment";
import Login from "./pages/Login";
import Register from "./pages/Register";

// ================= ADMIN PAGES =================
import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
import AdminBlogForm from "./admin/AdminBlogForm";
import AdminBlogList from "./admin/AdminBlogList";
import AdminEditBlog from "./admin/AdminEditBlog";

// ================= ROUTE GUARDS =================
import AdminRoute from "./routes/AdminRoute";

function App() {
  return (
    <Router>
      {/* Header visible on all pages */}
      <Header />

      <Routes>
        {/* ========== PUBLIC ROUTES ========== */}
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<DoctorServices />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blogs" element={<BlogPage />} />
        <Route path="/appointments" element={<BookAppointment />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ========== ADMIN AUTH ========== */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* ========== ADMIN DASHBOARD ========== */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        {/* ========== ADMIN BLOG MANAGEMENT ========== */}
        <Route
          path="/admin/blogs"
          element={
            <AdminRoute>
              <AdminBlogList />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/blogs/create"
          element={
            <AdminRoute>
              <AdminBlogForm />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/blogs/edit/:id"
          element={
            <AdminRoute>
              <AdminEditBlog />
            </AdminRoute>
          }
        />
      </Routes>

      {/* Footer visible on all pages */}
      <Footer />
      <ToastContainer position="top-right" autoClose={2000} />
    </Router>
  );
}

export default App;
