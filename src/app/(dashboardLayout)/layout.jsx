const DashboardLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen">
      <aside className="w-54 border ">sidebar</aside>
      <div className="border w-full">{children}</div>
    </div>
  );
};

export default DashboardLayout;
