
import { House, UsersRound, UserRound, LogOut } from "@/assets/Icons/Icons";

interface SidebarItemProps {
  icon: React.ReactNode;
  title: string;
  isActive?: boolean;
  isLogout?: boolean;
}

export default function SidebarItems({icon,title,isActive=false,isLogout=false}:SidebarItemProps) {
  const itemFeatures = [
    { title: "Dashboard", icon: <House className="w-5 h-5" />, isActive: false },
    { title: "Users", icon: <UsersRound className="w-5 h-5" />, isActive: true }, 
    { title: "Profile", icon: <UserRound className="w-5 h-5" />, isActive: false },
    { title: "Logout", icon: <LogOut className="w-5 h-5" />, isLogout: true },
  ];

  return (
    <div className="flex flex-col gap-2 w-full px-4">
      {itemFeatures.map((item, index) => (
        <div
          key={index}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 ${
            item.isLogout
              ? "mt-8 ds-text-danger hover:ds-bg-danger-200 " 
              : item.isActive
              ? "ds-bg-primary-alts-200 ds-text-main font-semibold" 
              : "ds-text-alt hover:bg-gray-100" 
          }`}
        >
          <span className={item.isLogout ? "ds-text-danger" : item.isActive ? "ds-text-main" : "ds-text-alt"}>
            {item.icon}
          </span>
          
          <span className="text-sm font-medium">{item.title}</span>
        </div>
      ))}
    </div>
  );
}