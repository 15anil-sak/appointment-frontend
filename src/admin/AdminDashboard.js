import AdminLayout from "./AdminLayout";

const AdminDashboard = () => {
    return (
        <AdminLayout>
            <h1>Welcome Tejaswi</h1>
            <p>Manage your application from here.</p>

            <div style={{ display: "flex", gap: "20px", marginTop: "30px" }}>
                <StatCard title="Total Blogs" value="(dynamic later)" />
                <StatCard title="Appointments" value="(next phase)" />
            </div>
        </AdminLayout>
    );
};

const StatCard = ({ title, value }) => (
    <div
        style={{
            background: "#ffffff",
            padding: "20px",
            borderRadius: "8px",
            width: "200px",
            boxShadow: "0 0 10px rgba(0,0,0,0.05)",
        }}
    >
        <h3>{title}</h3>
        <p style={{ fontSize: "20px", fontWeight: "bold" }}>{value}</p>
    </div>
);

export default AdminDashboard;
