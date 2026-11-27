import DashboardLogo from "../molecules/DashboardLogo";
import SidebarItems from "../molecules/SidebarItems";
import SidebarUser from "../molecules/SidebarUser";
import { UserRound } from "@/assets/Icons/Icons";

export default function Sidebar() {
  return (
    <aside className="ds-bg  w-64 h-screen flex flex-col justify-between pb-5 pe-4 ">

      <div className="flex flex-col gap-6">
        <DashboardLogo />
        <SidebarItems />
      </div>

      <div className="pt-4 ">
        <SidebarUser 
          name="Admin User" 
          email="admin@example.com" 
          avatarIcon={<UserRound className="w-5 h-5" />} 
        />
      </div>
      
    </aside>
  );
}