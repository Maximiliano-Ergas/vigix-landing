"use client";
import {
  User,
  Car,
  Radio,
  PawPrint,
  PlayCircle,
  Video,
  ChevronRight,
  Home,
  Bell,
  Grid2x2,
  Wifi,
  Signal,
  BatteryFull,
} from "lucide-react";

type Severity = "high" | "medium" | "low";

const SEV = {
  high: { color: "#EF4444", bg: "#450A0A", label: "Crítico" },
  medium: { color: "#FACC15", bg: "#2D2200", label: "Medio" },
  low: { color: "#10B981", bg: "#064E3B", label: "Bajo" },
};

const TYPE = {
  person: { icon: User, label: "Persona" },
  vehicle: { icon: Car, label: "Vehículo" },
  motion: { icon: Radio, label: "Movimiento" },
  animal: { icon: PawPrint, label: "Animal" },
};

type EventItem = {
  type: keyof typeof TYPE;
  severity: Severity;
  title: string;
  camera: string;
  time: string;
  clip: number;
  unread?: boolean;
};

const events: EventItem[] = [
  {
    type: "person",
    severity: "high",
    title: "Persona no autorizada en acceso restringido",
    camera: "Entrada Principal",
    time: "14:32",
    clip: 28,
    unread: true,
  },
  {
    type: "vehicle",
    severity: "medium",
    title: "Vehículo detenido en zona restringida",
    camera: "Estacionamiento",
    time: "13:10",
    clip: 42,
    unread: true,
  },
  {
    type: "motion",
    severity: "low",
    title: "Movimiento detectado en pasillo norte",
    camera: "Pasillo Norte",
    time: "11:20",
    clip: 15,
  },
  {
    type: "animal",
    severity: "low",
    title: "Animal detectado en terraza",
    camera: "Terraza",
    time: "10:05",
    clip: 18,
  },
];

const filters = [
  { label: "Todos", count: 6, color: "#38BDF8", active: true },
  { label: "Bajo", count: 2, color: "#10B981" },
  { label: "Medio", count: 1, color: "#FACC15" },
  { label: "Crítico", count: 3, color: "#EF4444" },
];

function EventCard({ ev }: { ev: EventItem }) {
  const sev = SEV[ev.severity];
  const t = TYPE[ev.type];
  const Icon = t.icon;
  return (
    <div
      className="flex items-center gap-3 bg-[#1F2937] rounded-2xl p-3.5 border border-[#2D3748]"
      style={ev.unread ? { borderLeftColor: sev.color, borderLeftWidth: 3 } : undefined}
    >
      <div
        className="w-11 h-11 rounded-[13px] flex items-center justify-center flex-shrink-0"
        style={{ background: sev.bg }}
      >
        <Icon className="w-5 h-5" style={{ color: sev.color }} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-1 flex-wrap">
          <span
            className="text-[10px] font-semibold rounded px-1.5 py-0.5"
            style={{ background: sev.bg, color: sev.color }}
          >
            {sev.label}
          </span>
          <span className="text-[11px] text-[#6B7280]">{t.label}</span>
          {ev.unread && <span className="w-[7px] h-[7px] rounded-full bg-[#38BDF8]" />}
          <span className="ml-auto text-[11px] text-[#6B7280]">{ev.time}</span>
        </div>

        <p className="text-[13px] font-semibold text-[#F9FAFB] leading-snug mb-2 line-clamp-2">
          {ev.title}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Video className="w-3 h-3 text-[#6B7280]" />
            <span className="text-[11px] text-[#6B7280] truncate">{ev.camera}</span>
          </div>
          <div className="flex items-center gap-1 bg-[#0C2840] rounded-md px-2 py-0.5">
            <PlayCircle className="w-3 h-3 text-[#38BDF8]" />
            <span className="text-[11px] text-[#38BDF8] font-semibold">{ev.clip}s</span>
          </div>
        </div>
      </div>

      <ChevronRight className="w-4 h-4 text-[#4B5563] flex-shrink-0" />
    </div>
  );
}

export default function PhoneMockup() {
  return (
    <div className="relative mx-auto" style={{ width: 300 }}>
      {/* iPhone frame */}
      <div className="relative rounded-[3rem] bg-[#1a1a1a] p-2.5 shadow-2xl border border-[#2a2a2a] glow-blue">
        {/* Screen */}
        <div className="relative rounded-[2.4rem] overflow-hidden bg-[#111827]" style={{ height: 620 }}>
          {/* Dynamic island */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-30" />

          {/* Status bar */}
          <div className="relative z-20 flex items-center justify-between px-6 pt-3.5 pb-1">
            <span className="text-[12px] font-semibold text-white">9:41</span>
            <div className="flex items-center gap-1.5">
              <Signal className="w-3.5 h-3.5 text-white" />
              <Wifi className="w-3.5 h-3.5 text-white" />
              <BatteryFull className="w-5 h-5 text-white" />
            </div>
          </div>

          {/* App header */}
          <div className="px-5 pt-3 pb-3">
            <h3 className="text-[26px] font-extrabold text-[#F9FAFB] tracking-tight leading-none">
              Eventos
            </h3>
            <p className="text-[13px] text-[#6B7280] mt-1.5">6 detectados · 4 sin leer</p>
          </div>

          {/* Filter tabs */}
          <div className="flex gap-2 px-4 mb-3">
            {filters.map((f) => (
              <div
                key={f.label}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border"
                style={
                  f.active
                    ? { background: `${f.color}20`, borderColor: f.color }
                    : { background: "#1F2937", borderColor: "#374151" }
                }
              >
                <span
                  className="text-[11px]"
                  style={{
                    color: f.active ? f.color : "#6B7280",
                    fontWeight: f.active ? 700 : 500,
                  }}
                >
                  {f.label}
                </span>
                <span
                  className="min-w-[16px] h-4 rounded-full flex items-center justify-center px-1"
                  style={{ background: f.active ? f.color : "#374151" }}
                >
                  <span
                    className="text-[9px] font-bold"
                    style={{ color: f.active ? "#fff" : "#6B7280" }}
                  >
                    {f.count}
                  </span>
                </span>
              </div>
            ))}
          </div>

          {/* Event list */}
          <div className="px-4 space-y-2.5 overflow-hidden" style={{ height: 360 }}>
            {events.map((ev, i) => (
              <EventCard key={i} ev={ev} />
            ))}
          </div>

          {/* Fade to tab bar */}
          <div className="absolute bottom-[58px] left-0 right-0 h-12 bg-gradient-to-t from-[#111827] to-transparent z-10" />

          {/* Bottom tab bar */}
          <div className="absolute bottom-0 left-0 right-0 bg-[#1F2937] border-t border-[#374151] flex items-center justify-around pt-2.5 pb-5 z-20">
            {[
              { icon: Home, label: "Inicio" },
              { icon: Bell, label: "Eventos", active: true },
              { icon: Grid2x2, label: "Cámaras" },
              { icon: User, label: "Perfil" },
            ].map(({ icon: Icon, label, active }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <Icon
                  className="w-5 h-5"
                  style={{ color: active ? "#38BDF8" : "#6B7280" }}
                  fill={active ? "#38BDF8" : "none"}
                />
                <span
                  className="text-[9px]"
                  style={{ color: active ? "#38BDF8" : "#6B7280", fontWeight: active ? 600 : 400 }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating push notification — incoming banner above the phone */}
      <div className="hidden md:block absolute bottom-full left-1/2 -translate-x-1/2 mb-5 w-64 bg-[#1F2937]/95 backdrop-blur-md border border-[#374151] rounded-2xl p-3 shadow-2xl float-animation z-40">
        <div className="flex items-start gap-2.5">
          <div className="w-9 h-9 bg-[#38BDF8]/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Bell className="w-4 h-4 text-[#38BDF8]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold text-white">Vigix.AI</p>
              <p className="text-[9px] text-[#6B7280]">ahora</p>
            </div>
            <p className="text-[10px] text-[#9CA3AF] leading-snug mt-0.5">
              Persona detectada en Entrada Principal. Toca para ver el clip.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
