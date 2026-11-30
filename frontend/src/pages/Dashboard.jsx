import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PawPrint, Bell, Syringe, Stethoscope, Camera, Video, Hospital, ShieldCheck } from "lucide-react";
import client from "../api/client";
import { useAuth } from "../context/AuthContext";
import { Card, PageHeader, SeverityBadge, EmptyState } from "../components/ui";

function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <Card className="flex items-center gap-4 hover:shadow-[rgba(0,0,0,0.12)_0px_4px_10px_0px]">
      <div className={`flex h-12 w-12 items-center justify-center rounded-[5px] ${accent} shadow-sm`}>
        <Icon size={22} strokeWidth={2} className="text-white" />
      </div>
      <div>
        <p className="font-display text-2xl font-bold text-[#124C60]">{value}</p>
        <p className="text-xs font-semibold text-[#6C757D] uppercase tracking-wider">{label}</p>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [animals, setAnimals] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [vaccinations, setVaccinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      client.get("/animals"),
      client.get("/alerts"),
      client.get("/vaccinations/upcoming?days=14"),
    ])
      .then(([a, al, v]) => {
        setAnimals(a.data.animals);
        setAlerts(al.data.alerts);
        setVaccinations(v.data.vaccinations);
      })
      .finally(() => setLoading(false));
  }, []);

  const unresolvedAlerts = alerts.filter((a) => !a.resolved);

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user.name.split(" ")[0]}`}
        subtitle={
          user.role === "farmer"
            ? "Here's what's happening across your livestock today."
            : user.role === "vet"
            ? "Here's what needs your attention today."
            : "Platform-wide diagnostic & IoT snapshot."
        }
      />

      {/* 4 Core Stat Cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={PawPrint} label="Registered Livestock" value={loading ? "…" : animals.length} accent="bg-[#007BFF]" />
        <StatCard icon={Bell} label="Active Telemetry Alerts" value={loading ? "…" : unresolvedAlerts.length} accent="bg-[#DC2626]" />
        <StatCard icon={Syringe} label="Vaccinations Due (14d)" value={loading ? "…" : vaccinations.length} accent="bg-[#F59E0B]" />
        <StatCard icon={ShieldCheck} label="Designated Role" value={<span className="capitalize">{user.role}</span>} accent="bg-[#124C60]" />
      </div>

      {/* 2 Main Action/Overview Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <div className="mb-4 flex items-center justify-between border-b border-[#CCCCCC]/40 pb-3">
            <h2 className="font-display text-base font-bold text-[#124C60] flex items-center gap-2">
              <Bell size={18} className="text-[#DC2626]" /> Recent Emergency Alerts
            </h2>
            <Link to="/alerts" className="text-xs font-bold text-[#007BFF] hover:underline">
              View all alerts &rarr;
            </Link>
          </div>
          {unresolvedAlerts.length === 0 ? (
            <EmptyState title="No active alerts" subtitle="IoT sensor readings and automated vaccination alerts will show up here." />
          ) : (
            <ul className="space-y-3">
              {unresolvedAlerts.slice(0, 5).map((a) => (
                <li key={a.id} className="flex items-start justify-between gap-3 rounded-[5px] border border-[#CCCCCC]/60 bg-[#F5F8FF]/50 px-3.5 py-2.5 transition hover:bg-[#F5F8FF]">
                  <div>
                    <p className="text-sm font-bold text-[#124C60]">{a.animal_name}</p>
                    <p className="text-xs font-medium text-[#6C757D]">{a.message}</p>
                  </div>
                  <SeverityBadge severity={a.severity} />
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between border-b border-[#CCCCCC]/40 pb-3">
            <h2 className="font-display text-base font-bold text-[#124C60] flex items-center gap-2">
              <Syringe size={18} className="text-[#007BFF]" /> Upcoming Vaccinations
            </h2>
            <Link to="/vaccinations" className="text-xs font-bold text-[#007BFF] hover:underline">
              View schedule &rarr;
            </Link>
          </div>
          {vaccinations.length === 0 ? (
            <EmptyState title="Nothing due soon" subtitle="National vaccination drives and herd booster shots due in the next 14 days will appear here." />
          ) : (
            <ul className="space-y-3">
              {vaccinations.slice(0, 5).map((v) => (
                <li key={v.id} className="flex items-center justify-between rounded-[5px] border border-[#CCCCCC]/60 bg-[#F5F8FF]/50 px-3.5 py-2.5 transition hover:bg-[#F5F8FF]">
                  <div>
                    <p className="text-sm font-bold text-[#124C60]">{v.vaccine_name}</p>
                    <p className="text-xs font-medium text-[#6C757D]">{v.animal_name}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#007BFF] bg-blue-50 px-2 py-0.5 rounded-[5px] border border-blue-200">
                    {v.due_date.slice(0, 10)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {/* Quick Launchpad Navigation */}
      {(user.role === "farmer" || user.role === "vet") && (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link to="/nearby-vets" className="group">
            <Card className="flex items-center gap-3 transition-all duration-200 group-hover:border-[#007BFF] group-hover:shadow-[rgba(0,0,0,0.12)_0px_4px_10px_0px]">
              <div className="flex h-10 w-10 items-center justify-center rounded-[5px] bg-[#007BFF]/10 text-[#007BFF] group-hover:bg-[#007BFF] group-hover:text-white transition-colors">
                <Hospital size={20} />
              </div>
              <div>
                <span className="text-sm font-bold text-[#124C60] group-hover:text-[#007BFF]">Nearby Hospitals</span>
                <p className="text-[11px] text-[#6C757D]">GPS routing & 24/7 care</p>
              </div>
            </Card>
          </Link>

          <Link to="/image-diagnosis" className="group">
            <Card className="flex items-center gap-3 transition-all duration-200 group-hover:border-[#007BFF] group-hover:shadow-[rgba(0,0,0,0.12)_0px_4px_10px_0px]">
              <div className="flex h-10 w-10 items-center justify-center rounded-[5px] bg-[#124C60]/10 text-[#124C60] group-hover:bg-[#124C60] group-hover:text-white transition-colors">
                <Camera size={20} />
              </div>
              <div>
                <span className="text-sm font-bold text-[#124C60] group-hover:text-[#007BFF]">Clinical Vision AI</span>
                <p className="text-[11px] text-[#6C757D]">Google Lens lesion scan</p>
              </div>
            </Card>
          </Link>

          <Link to="/symptom-checker" className="group">
            <Card className="flex items-center gap-3 transition-all duration-200 group-hover:border-[#007BFF] group-hover:shadow-[rgba(0,0,0,0.12)_0px_4px_10px_0px]">
              <div className="flex h-10 w-10 items-center justify-center rounded-[5px] bg-[#F59E0B]/10 text-[#D97706] group-hover:bg-[#F59E0B] group-hover:text-white transition-colors">
                <Stethoscope size={20} />
              </div>
              <div>
                <span className="text-sm font-bold text-[#124C60] group-hover:text-[#007BFF]">Symptom Checker</span>
                <p className="text-[11px] text-[#6C757D]">ML disease prediction</p>
              </div>
            </Card>
          </Link>

          <Link to="/telemedicine" className="group">
            <Card className="flex items-center gap-3 transition-all duration-200 group-hover:border-[#007BFF] group-hover:shadow-[rgba(0,0,0,0.12)_0px_4px_10px_0px]">
              <div className="flex h-10 w-10 items-center justify-center rounded-[5px] bg-[#10B981]/10 text-[#059669] group-hover:bg-[#10B981] group-hover:text-white transition-colors">
                <Video size={20} />
              </div>
              <div>
                <span className="text-sm font-bold text-[#124C60] group-hover:text-[#007BFF]">Telemedicine Video</span>
                <p className="text-[11px] text-[#6C757D]">Book vet consultation</p>
              </div>
            </Card>
          </Link>
        </div>
      )}
    </div>
  );
}
