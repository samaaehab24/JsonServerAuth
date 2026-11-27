
import Cards from "../../shared/components/organisms/Cards";
import Navbar from "../../shared/components/organisms/Navbar";
import Sidebar from "../../shared/components/organisms/Sidebar";
import UserList from "../../shared/components/organisms/UserList";

export default function DashboardPage() {
  return (
    <div className="flex h-screen w-full overflow-hidden p-8">

      <div className="h-full border-r border-gray-200 ds-bg">
        <Sidebar />
      </div>

      <div className="flex flex-col flex-1 h-full overflow-y-auto">
        <Navbar />

        <main className="p-6 flex flex-col gap-6">
          <Cards />
          <UserList />
        </main>
      </div>

    </div>
  );
}
