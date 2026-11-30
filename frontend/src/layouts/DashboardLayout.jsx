import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Logo from "../components/Logo";
import {
  LayoutDashboard,
  PawPrint,
  Activity,
  MapPin,
  Stethoscope,
  Mic,
  Camera,
  Syringe,
  Bell,
  Video,
  ShieldCheck,
  LogOut,
  Hospital,
  PhoneCall,
  Shield,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useSocket } from "../context/SocketContext";
import client from "../api/client";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, roles: ["farmer", "vet", "admin"], end: true },
  { to: "/livestock", label: "Livestock Registry", icon: PawPrint, roles: ["farmer", "vet", "admin"] },
  { to: "/monitoring", label: "IoT Telemetry", icon: Activity, roles: ["farmer", "vet", "admin"] },
  { to: "/pasture-map", label: "GPS Pasture Map", icon: MapPin, roles: ["farmer", "vet", "admin"] },
  { to: "/nearby-vets", label: "Veterinary Hospitals", icon: Hospital, roles: ["farmer", "vet", "admin"] },
  { to: "/voice-assistant", label: "AI Voice Assistant", icon: Mic, roles: ["farmer", "vet"] },
  { to: "/symptom-checker", label: "Symptom Checker", icon: Stethoscope, roles: ["farmer", "vet"] },
  { to: "/image-diagnosis", label: "Clinical Vision AI", icon: Camera, roles: ["farmer", "vet"] },
  { to: "/vaccinations", label: "Vaccination Schedule", icon: Syringe, roles: ["farmer", "vet", "admin"] },
  { to: "/telemedicine", label: "Telemedicine Video", icon: Video, roles: ["farmer", "vet"] },
  { to: "/alerts", label: "Emergency Alerts", icon: Bell, roles: ["farmer", "vet", "admin"] },
  { to: "/admin", label: "Admin Console", icon: ShieldCheck, roles: ["admin"] },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const { socket } = useSocket();
  const navigate = useNavigate();
  const [unresolvedAlerts, setUnresolvedAlerts] = useState(0);

  useEffect(() => {
    client.get("/alerts").then((res) => {
      setUnresolvedAlerts(res.data.alerts.filter((a) => !a.resolved).length);
    });
  }, []);

  useEffect(() => {
    if (!socket) return;
    const onAlert = () => setUnresolvedAlerts((n) => n + 1);
    socket.on("alert:new", onAlert);
    return () => socket.off("alert:new", onAlert);
  }, [socket]);

  const items = NAV_ITEMS.filter((i) => i.roles.includes(user.role));

  return (
    <div className="flex h-screen bg-[#F5F8FF]">
      {/* ── Deep Navy Sidebar (#124C60) ── */}
      <aside className="flex w-64 flex-shrink-0 flex-col border-r border-[#124C60]/40 bg-[#124C60] text-white shadow-lg">
        {/* Brand Header */}
        <div className="border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Logo variant="orbital" className="h-9 w-9" />
            <div>
              <p className="font-display text-lg font-extrabold tracking-tight text-white leading-tight">
                VetAI <span className="text-[#38BDF8]">360</span>
              </p>
              <p className="text-[10.5px] font-medium text-white/60">
                Smart Veterinary Healthcare
              </p>
            </div>
          </div>
        </div>

          {/* Navigation Links */}
          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4 scrollbar-thin">
            {items.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-[5px] px-3 py-2.5 text-xs font-semibold tracking-wide transition-all duration-200 ${
                    isActive
                      ? "bg-[#007BFF] text-white shadow-[rgba(0,0,0,0.16)_0px_3px_6px_0px]"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon size={17} strokeWidth={2} />
                <span className="flex-1 truncate">{label}</span>
                {label.includes("Alerts") && unresolvedAlerts > 0 && (
                  <span className="rounded-[5px] bg-[#DC2626] px-1.5 py-0.5 text-[10px] font-extrabold text-white shadow-sm">
                    {unresolvedAlerts}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* User Profile & Sign Out Footer */}
          <div className="border-t border-white/10 bg-[#0C3646]/70 px-4 py-3.5">
            <div className="mb-2.5 flex items-center gap-2.5">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-[5px] bg-[#007BFF] font-display text-xs font-bold text-white shadow-sm">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-white">{user.name}</p>
                <span className="inline-block rounded-[5px] bg-[#38BDF8]/20 px-1.5 py-0.2 text-[9.5px] font-bold uppercase tracking-wider text-[#38BDF8]">
                  {user.role}
                </span>
              </div>
            </div>
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-[5px] border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-white/80 transition-all duration-200 hover:bg-white/15 hover:text-white cursor-pointer"
            >
              <LogOut size={14} /> Sign out
            </button>
          </div>
        </aside>

        {/* ── Main Viewport (Canvas Background: #F5F8FF) ── */}
        <main className="flex-1 overflow-y-auto bg-[#F5F8FF] scrollbar-thin">
          <div className="mx-auto max-w-7xl px-8 py-8">
            <Outlet />
          </div>
        </main>
    </div>
  );
}
