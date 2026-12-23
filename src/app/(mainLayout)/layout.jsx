import Footer from "@/components/ui/Footer";
import Navbar from "@/components/ui/Navbar";

export default function MainLayout({ children }) {
  return (
    <div>
      <Navbar></Navbar>
      <div className="container mx-auto min-h-screen px-4 lg:px-0">
        {children}
      </div>
      <Footer></Footer>
    </div>
  );
}
