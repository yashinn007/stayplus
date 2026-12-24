import { DashboardSideMenu } from "@/components/dashboard/sidebar/DashboardSideMenu";

const DashboardLayout = ({ children }) => {
  return (
    <div className="lg:flex min-h-screen">
      {/* <aside className="w-64 border bg-black/50 text-white"> */}
      <DashboardSideMenu></DashboardSideMenu>
      {/* </aside> */}
      <div className="flex-1 p-5">{children}</div>
    </div>
  );
};

export default DashboardLayout;
