import Image from "next/image";
import logo from "@/assets/logo.png";
import Link from "next/link";
import { LuFacebook, LuInstagram, LuLinkedin, LuTwitter } from "react-icons/lu";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { Suspense } from "react";
import { Spinner } from "@heroui/react";

const UserDashboardLink = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;

  if (!user) return null;

  return (
    <Link className="hover:text-[#1B9BFB]" href={`/dashboard/${user?.role}`}>
      Dashboard
    </Link>
  );
};

const Footer = async () => {
  return (
    <footer className=" bg-[#FFD33E]/80 px-4 lg:px-0  grid grid-cols-2 md:grid-cols-4 py-12">
      <div className="col-span-2 mb-5 md:mb-0 md:pl-5 lg:pl-25">
        <div className="flex items-center">
          <Image
            src={logo}
            alt="Logo"
            height={300}
            width={300}
            loading="eager"
            className="w-13 md:w-16 h-auto"
          ></Image>
          <h1 className="font-bold text-xl md:text-2xl text-black/80">
            StayPlus
          </h1>
        </div>
        <p className="text-gray-700">
          Discover, book, and manage verified rental properties across <br />
          Bangladesh with secure online payments and seamless workflows.
        </p>
      </div>
      <div className="flex flex-col justify-center space-y-2 text-gray-700">
        <h4 className="text-xl font-medium">Quick Links</h4>
        <Link className="mt-1 hover:text-[#1B9BFB]" href={"/"}>
          Home
        </Link>
        <Link className="hover:text-[#1B9BFB]" href={"/all-roperties"}>
          All Properties
        </Link>
        {/* dynamic link */}
        <Suspense fallback={<Spinner size="sm" />}>
          <UserDashboardLink></UserDashboardLink>
        </Suspense>
      </div>
      <div className="">
        <h4 className="text-xl text-gray-700 font-medium">Follow Us</h4>
        <div className="flex gap-3 mt-3 flex-wrap ">
          <span className="p-4 border border-[#1B9BFB] rounded-lg ">
            <LuFacebook className="text-[#1B9BFB]" />{" "}
          </span>
          <span className="p-4 border border-[#1B9BFB] rounded-lg ">
            <LuInstagram className="text-[#1B9BFB]" />
          </span>
          <span className="p-4 border border-[#1B9BFB] rounded-lg ">
            <LuTwitter className="text-[#1B9BFB]" />
          </span>
          <span className="p-4 border border-[#1B9BFB] rounded-lg">
            <LuLinkedin className="text-[#1B9BFB]" />
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
