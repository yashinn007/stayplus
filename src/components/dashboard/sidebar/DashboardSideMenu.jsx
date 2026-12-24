import { LayoutSideContentLeft } from "@gravity-ui/icons";
import { Button, Drawer } from "@heroui/react";
import MenuItems from "./MenuItems";

export function DashboardSideMenu() {
  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r boarder-default p-4 lg:block shadow-sm ">
        <MenuItems></MenuItems>
      </aside>
      <Drawer>
        <Button variant="secondary" className="lg:hidden mt-2 ml-2">
          <LayoutSideContentLeft></LayoutSideContentLeft>
          Sidebar
        </Button>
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
