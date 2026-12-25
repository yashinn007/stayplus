import { LayoutSideContentLeft } from "@gravity-ui/icons";
import { Button, Drawer } from "@heroui/react";
import MenuItems from "./MenuItems";
import Image from "next/image";
import logo from "@/assets/logo.png";
import Link from "next/link";

export function DashboardSideMenu() {
  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r boarder-default p-4 lg:block shadow-sm ">
        <MenuItems></MenuItems>
      </aside>
      <Drawer>
        <div className="lg:hidden flex justify-between items-center p-2 sm:p-3">
          <Button
            variant="secondary"
            className="rounded-xl border border-[#FFD33E]"
          >
            <LayoutSideContentLeft></LayoutSideContentLeft>
            Sidebar
          </Button>
          {/* website logo */}
          <div>
            <Link href={"/"} className="flex items-center">
              <Image
                src={logo}
                alt="Logo"
                height={300}
                width={300}
                loading="eager"
                className="w-10 md:w-16 h-auto"
              ></Image>
              <h1 className="font-bold text-xl md:text-xl text-black/70">
                StayPlus
              </h1>
            </Link>
          </div>
        </div>
        <Drawer.Backdrop>
          <Drawer.Content placement="left">
            <Drawer.Dialog className="w-70">
              <Drawer.CloseTrigger />
              <Drawer.Body>
                <MenuItems></MenuItems>
              </Drawer.Body>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>
    </>
  );
}
