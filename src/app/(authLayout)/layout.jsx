import Navbar from "@/components/ui/Navbar";

export default function AuthLayout({ children }) {
  return (
    <div>
      <Navbar></Navbar>
      <div className="container mx-auto min-h-screen px-4 lg:px-0">
        {children}
      </div>
    </div>
  );
}
