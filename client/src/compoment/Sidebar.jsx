import {
  LayoutDashboard,
  Package,
  CalendarDays,
  Search,
  Bell,
  BarChart3,
  Settings,
  User,
  LogOut,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Assets",
    icon: Package,
  },
  {
    name: "Reservations",
    icon: CalendarDays,
  },
  {
    name: "Browse Assets",
    icon: Search,
  },
  {
    name: "Requests",
    icon: Bell,
  },
  {
    name: "Reports",
    icon: BarChart3,
  },
];

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-950 text-white flex flex-col">

      {/* Logo */}
      <div className="h-20 flex items-center px-6 border-b border-slate-800">
        <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center mr-3">
          <Package size={20} />
        </div>

        <div>
          <h1 className="font-semibold text-sm">
            Smart Asset
          </h1>
          <p className="text-xs text-slate-400">
            Reservation
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">

        <p className="text-xs text-slate-500 uppercase px-3 mb-3">
          Menu
        </p>

        <div className="space-y-1">
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition
                  ${
                    index === 0
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }
                `}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Bottom section */}
      <div className="px-4 pb-5 border-t border-slate-800 pt-4">

        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-slate-400 hover:bg-slate-800 hover:text-white">
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-slate-400 hover:bg-slate-800 hover:text-white">
          <User size={19} />
          <span>Profile</span>
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-red-400 hover:bg-red-500/10">
          <LogOut size={19} />
          <span>Logout</span>
        </button>

      </div>
    </aside>
  );
}

export default Sidebar;