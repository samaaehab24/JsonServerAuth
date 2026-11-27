import DashboardTitle from "../molecules/DashboardTitle";
import SearchInput from "../molecules/SearchInput";
export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-5">
      <DashboardTitle/>
      <SearchInput/>
    </div>
  )
}
