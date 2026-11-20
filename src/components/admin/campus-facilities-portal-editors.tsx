"use client";

import React from "react";
import {
    Plus,
    Trash2,
    FileText,
    Compass,
    Building2,
    Users,
    Shield,
    Bus,
} from "lucide-react";

interface EditorProps {
    value: Record<string, unknown>;
    disabled?: boolean;
    onChange: (val: Record<string, unknown>) => void;
}

// =============================================================
// PHASE 8: CAMPUS LIFE & CELLS MASTER EDITOR
// =============================================================
export function CampusLifeMasterEditor({ value, disabled, onChange }: EditorProps) {
    const hero = (value.hero as Record<string, string>) || {};
    const pillars = (value.pillars as Array<{ title: string; desc: string }>) || [];
    const coordinator = (value.coordinator as Record<string, string>) || {};
    const committee = (value.committee as Array<{ role: string; name: string; dept?: string; phone?: string; designation?: string }>) || [];

    const updateHero = (field: string, val: string) => {
        onChange({
            ...value,
            hero: { ...hero, [field]: val },
        });
    };

    const updateCoordinator = (field: string, val: string) => {
        onChange({
            ...value,
            coordinator: { ...coordinator, [field]: val },
        });
    };

    return (
        <div className="space-y-6">
            {/* 1. Hero */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    <Compass className="w-4 h-4" /> Campus Life / Cell Identity
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[11px] font-medium text-zinc-400">Badge</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.badge || ""}
                            onChange={(e) => updateHero("badge", e.target.value)}
                            className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[11px] font-medium text-zinc-400">Title / Header</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.title || (value.title as string) || ""}
                            onChange={(e) => {
                                updateHero("title", e.target.value);
                                if (value.title) onChange({ ...value, title: e.target.value });
                            }}
                            className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white font-medium"
                        />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-[11px] font-medium text-zinc-400">Description / Subtitle</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={hero.subtitle || (value.mandate as string) || ""}
                        onChange={(e) => updateHero("subtitle", e.target.value)}
                        className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white"
                    />
                </div>
            </div>

            {/* 2. Coordinator / In-charge Profile (if present) */}
            {(coordinator.name !== undefined || value.convenor !== undefined) && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider flex items-center gap-2">
                        <Users className="w-4 h-4" /> Faculty Coordinator / Cell Convenor
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Coordinator Name</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={coordinator.name || (value.convenor as string) || ""}
                                onChange={(e) => {
                                    updateCoordinator("name", e.target.value);
                                    if (value.convenor) onChange({ ...value, convenor: e.target.value });
                                }}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded px-3 py-2 text-xs text-white"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Department / Role</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={coordinator.dept || ""}
                                onChange={(e) => updateCoordinator("dept", e.target.value)}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded px-3 py-2 text-xs text-white"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Contact / Phone</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={coordinator.phone || ""}
                                onChange={(e) => updateCoordinator("phone", e.target.value)}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded px-3 py-2 text-xs text-white"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* 3. Committee Members / Statutory Cell Roster */}
            {committee.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider flex items-center gap-2">
                            <Shield className="w-4 h-4" /> Cell Committee Members ({committee.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                onChange({ ...value, committee: [...committee, { role: "Member", name: "Faculty / Student Name", dept: "Department" }] });
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 text-[11px] font-semibold flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Member
                        </button>
                    </div>
                    <div className="space-y-2">
                        {committee.map((m, i) => (
                            <div key={i} className="p-3 rounded-lg bg-[#0B0D12] border border-white/[0.06] grid grid-cols-1 md:grid-cols-3 gap-2 items-center">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={m.name}
                                    onChange={(e) => {
                                        const updated = [...committee];
                                        updated[i] = { ...m, name: e.target.value };
                                        onChange({ ...value, committee: updated });
                                    }}
                                    placeholder="Name"
                                    className="bg-white/[0.04] border border-white/[0.08] rounded px-2.5 py-1 text-xs text-white font-medium"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={m.role}
                                    onChange={(e) => {
                                        const updated = [...committee];
                                        updated[i] = { ...m, role: e.target.value };
                                        onChange({ ...value, committee: updated });
                                    }}
                                    placeholder="Role (e.g. Convenor, Member)"
                                    className="bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-xs text-[#D4AF37]"
                                />
                                <div className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={m.dept || m.designation || ""}
                                        onChange={(e) => {
                                            const updated = [...committee];
                                            updated[i] = { ...m, dept: e.target.value, designation: e.target.value };
                                            onChange({ ...value, committee: updated });
                                        }}
                                        placeholder="Dept / Designation"
                                        className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-xs text-zinc-300"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => onChange({ ...value, committee: committee.filter((_, idx) => idx !== i) })}
                                        className="text-zinc-500 hover:text-red-400 p-1"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* 4. Pillars or Initiatives */}
            {pillars.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                            Core Pillars / Activities ({pillars.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                onChange({ ...value, pillars: [...pillars, { title: "New Pillar", desc: "" }] });
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 text-[11px] font-semibold flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Pillar
                        </button>
                    </div>
                    <div className="space-y-3">
                        {pillars.map((p, i) => (
                            <div key={i} className="p-3 rounded-lg bg-[#0B0D12] border border-white/[0.06] space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={p.title}
                                        onChange={(e) => {
                                            const updated = [...pillars];
                                            updated[i] = { ...p, title: e.target.value };
                                            onChange({ ...value, pillars: updated });
                                        }}
                                        placeholder="Pillar Title"
                                        className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded px-2.5 py-1 text-xs text-white font-medium"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => onChange({ ...value, pillars: pillars.filter((_, idx) => idx !== i) })}
                                        className="text-zinc-500 hover:text-red-400 p-1"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={p.desc}
                                    onChange={(e) => {
                                        const updated = [...pillars];
                                        updated[i] = { ...p, desc: e.target.value };
                                        onChange({ ...value, pillars: updated });
                                    }}
                                    placeholder="Description..."
                                    className="w-full bg-white/[0.02] border border-white/[0.06] rounded px-2.5 py-1 text-xs text-zinc-300"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

// =============================================================
// PHASE 9: FACILITIES MASTER EDITOR
// =============================================================
export function FacilitiesMasterEditor({ value, disabled, onChange }: EditorProps) {
    const hero = (value.hero as Record<string, string>) || {};
    const stats = (value.stats as Array<{ label: string; value: string }>) || (value.specs as Array<{ label: string; value: string }>) || [];
    const routes = (value.routes as Array<{ routeNo: string; from: string; via: string; departure: string }>) || [];
    const portals = (value.portals as Array<{ name: string; tag: string; description: string; url: string; badge: string }>) || [];
    const librarian = (value.librarian as Record<string, string>) || {};

    const updateHero = (field: string, val: string) => {
        onChange({
            ...value,
            hero: { ...hero, [field]: val },
        });
    };

    return (
        <div className="space-y-6">
            {/* 1. Facility Hero */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    <Building2 className="w-4 h-4" /> Campus Facility Specifications
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[11px] font-medium text-zinc-400">Badge</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.badge || ""}
                            onChange={(e) => updateHero("badge", e.target.value)}
                            placeholder="e.g. Academic Learning Resource"
                            className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[11px] font-medium text-zinc-400">Facility Headline</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.title || ""}
                            onChange={(e) => updateHero("title", e.target.value)}
                            placeholder="Facility Headline"
                            className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white font-medium"
                        />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-[11px] font-medium text-zinc-400">Facility Description</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={hero.subtitle || ""}
                        onChange={(e) => updateHero("subtitle", e.target.value)}
                        className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white"
                    />
                </div>
            </div>

            {/* 2. Key Specs & Capacities / Statistics */}
            {(stats.length > 0 || librarian.name !== undefined) && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                            Key Specifications &amp; Collection Metrics ({stats.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                const next = [...stats, { label: "New Metric", value: "Value" }];
                                onChange({ ...value, stats: next, specs: next });
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 text-[11px] font-semibold flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Metric
                        </button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {stats.map((sp, i) => (
                            <div key={i} className="p-3 rounded-lg bg-[#0B0D12] border border-white/[0.06] space-y-1">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={sp.value}
                                    onChange={(e) => {
                                        const updated = [...stats];
                                        updated[i] = { ...sp, value: e.target.value };
                                        onChange({ ...value, stats: updated, specs: updated });
                                    }}
                                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-sm font-bold text-[#D4AF37] text-center"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={sp.label}
                                    onChange={(e) => {
                                        const updated = [...stats];
                                        updated[i] = { ...sp, label: e.target.value };
                                        onChange({ ...value, stats: updated, specs: updated });
                                    }}
                                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-[11px] text-zinc-300 text-center"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* 3. Online Library Portals & Databases (Knimbus, DELNET, NDLI) */}
            {portals.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                            Online Access Portals &amp; Digital Databases ({portals.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                onChange({
                                    ...value,
                                    portals: [
                                        ...portals,
                                        {
                                            name: "New Portal",
                                            tag: "e-Resource",
                                            description: "Portal description",
                                            url: "https://",
                                            badge: "Active",
                                        },
                                    ],
                                });
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 text-[11px] font-semibold flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Portal
                        </button>
                    </div>
                    <div className="space-y-3">
                        {portals.map((portal, i) => (
                            <div key={i} className="p-3.5 rounded-lg bg-[#0B0D12] border border-white/[0.06] space-y-2.5">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={portal.name}
                                        onChange={(e) => {
                                            const updated = [...portals];
                                            updated[i] = { ...portal, name: e.target.value };
                                            onChange({ ...value, portals: updated });
                                        }}
                                        placeholder="Portal Name (e.g. Knimbus)"
                                        className="md:col-span-2 bg-white/[0.04] border border-white/[0.08] rounded px-2.5 py-1 text-xs text-white font-bold"
                                    />
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={portal.tag}
                                        onChange={(e) => {
                                            const updated = [...portals];
                                            updated[i] = { ...portal, tag: e.target.value };
                                            onChange({ ...value, portals: updated });
                                        }}
                                        placeholder="Category Tag"
                                        className="bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-xs text-[#D4AF37]"
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={portal.url}
                                        onChange={(e) => {
                                            const updated = [...portals];
                                            updated[i] = { ...portal, url: e.target.value };
                                            onChange({ ...value, portals: updated });
                                        }}
                                        placeholder="https://..."
                                        className="md:col-span-2 bg-white/[0.02] border border-white/[0.06] rounded px-2.5 py-1 text-xs text-[#E5C158] font-mono"
                                    />
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            disabled={disabled}
                                            value={portal.badge}
                                            onChange={(e) => {
                                                const updated = [...portals];
                                                updated[i] = { ...portal, badge: e.target.value };
                                                onChange({ ...value, portals: updated });
                                            }}
                                            placeholder="Badge (e.g. Active)"
                                            className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-[11px] text-zinc-300"
                                        />
                                        <button
                                            type="button"
                                            disabled={disabled}
                                            onClick={() => onChange({ ...value, portals: portals.filter((_, idx) => idx !== i) })}
                                            className="text-zinc-500 hover:text-red-400 p-1"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={portal.description}
                                    onChange={(e) => {
                                        const updated = [...portals];
                                        updated[i] = { ...portal, description: e.target.value };
                                        onChange({ ...value, portals: updated });
                                    }}
                                    placeholder="Access instructions and portal description..."
                                    className="w-full bg-white/[0.02] border border-white/[0.06] rounded px-2.5 py-1.5 text-xs text-zinc-300"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* 4. In-Charge / Librarian Contact */}
            {librarian.name !== undefined && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                        Facility In-Charge / Librarian Information
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Designation / Name</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={librarian.name || ""}
                                onChange={(e) => onChange({ ...value, librarian: { ...librarian, name: e.target.value } })}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded px-3 py-2 text-xs text-white"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Contact Extension</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={librarian.phone || ""}
                                onChange={(e) => onChange({ ...value, librarian: { ...librarian, phone: e.target.value } })}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded px-3 py-2 text-xs text-white"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Service Hours</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={librarian.hours || ""}
                                onChange={(e) => onChange({ ...value, librarian: { ...librarian, hours: e.target.value } })}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded px-3 py-2 text-xs text-white"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* 3. Bus Routes (Transportation page) */}
            {routes.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider flex items-center gap-2">
                            <Bus className="w-4 h-4" /> Transit Bus Routes ({routes.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                onChange({
                                    ...value,
                                    routes: [...routes, { routeNo: `Route ${routes.length + 1}`, from: "Origin", via: "Main Route", departure: "7:45 AM" }],
                                });
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 text-[11px] font-semibold flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Route
                        </button>
                    </div>
                    <div className="space-y-2">
                        {routes.map((rt, i) => (
                            <div key={i} className="p-3 rounded-lg bg-[#0B0D12] border border-white/[0.06] grid grid-cols-1 md:grid-cols-4 gap-2 items-center">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={rt.routeNo}
                                    onChange={(e) => {
                                        const updated = [...routes];
                                        updated[i] = { ...rt, routeNo: e.target.value };
                                        onChange({ ...value, routes: updated });
                                    }}
                                    className="bg-white/[0.04] border border-white/[0.08] rounded px-2.5 py-1 text-xs text-[#D4AF37] font-bold"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={rt.from}
                                    onChange={(e) => {
                                        const updated = [...routes];
                                        updated[i] = { ...rt, from: e.target.value };
                                        onChange({ ...value, routes: updated });
                                    }}
                                    placeholder="Starting point"
                                    className="bg-white/[0.04] border border-white/[0.08] rounded px-2.5 py-1 text-xs text-white"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={rt.via}
                                    onChange={(e) => {
                                        const updated = [...routes];
                                        updated[i] = { ...rt, via: e.target.value };
                                        onChange({ ...value, routes: updated });
                                    }}
                                    placeholder="Via key stops"
                                    className="bg-white/[0.04] border border-white/[0.08] rounded px-2.5 py-1 text-xs text-zinc-300"
                                />
                                <div className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={rt.departure}
                                        onChange={(e) => {
                                            const updated = [...routes];
                                            updated[i] = { ...rt, departure: e.target.value };
                                            onChange({ ...value, routes: updated });
                                        }}
                                        placeholder="Time"
                                        className="w-24 bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-xs text-zinc-300"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => onChange({ ...value, routes: routes.filter((_, idx) => idx !== i) })}
                                        className="text-zinc-500 hover:text-red-400 p-1"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

// =============================================================
// PHASE 10: GENERAL PORTAL, NEWS, EVENTS & DOWNLOADS EDITOR
// =============================================================
export function GeneralPortalStructuredEditors({ value, disabled, onChange }: EditorProps) {
    const hero = (value.hero as Record<string, string>) || {};
    const sections = (value.sections as Array<{ title: string; content: string }>) || [];

    const updateHero = (field: string, val: string) => {
        onChange({
            ...value,
            hero: { ...hero, [field]: val },
        });
    };

    return (
        <div className="space-y-6">
            {/* 1. Page Header & Hero */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    <FileText className="w-4 h-4" /> Portal Page Content &amp; Meta
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[11px] font-medium text-zinc-400">Badge / Tagline</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.badge || ""}
                            onChange={(e) => updateHero("badge", e.target.value)}
                            className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[11px] font-medium text-zinc-400">Headline</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.title || (value.title as string) || ""}
                            onChange={(e) => {
                                updateHero("title", e.target.value);
                                if (value.title) onChange({ ...value, title: e.target.value });
                            }}
                            className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white font-medium"
                        />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-[11px] font-medium text-zinc-400">Introduction</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={hero.subtitle || (value.content as string) || ""}
                        onChange={(e) => updateHero("subtitle", e.target.value)}
                        className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white"
                    />
                </div>
            </div>

            {/* 2. Structured Content Sections (Legal / Terms / Privacy / Contact) */}
            {sections.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                            Legal / Institutional Articles ({sections.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                onChange({ ...value, sections: [...sections, { title: "Section Title", content: "" }] });
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 text-[11px] font-semibold flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Section
                        </button>
                    </div>
                    <div className="space-y-3">
                        {sections.map((sec, i) => (
                            <div key={i} className="p-3 rounded-lg bg-[#0B0D12] border border-white/[0.06] space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={sec.title}
                                        onChange={(e) => {
                                            const updated = [...sections];
                                            updated[i] = { ...sec, title: e.target.value };
                                            onChange({ ...value, sections: updated });
                                        }}
                                        className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded px-2.5 py-1 text-xs text-white font-medium"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => onChange({ ...value, sections: sections.filter((_, idx) => idx !== i) })}
                                        className="text-zinc-500 hover:text-red-400 p-1"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <textarea
                                    rows={3}
                                    disabled={disabled}
                                    value={sec.content}
                                    onChange={(e) => {
                                        const updated = [...sections];
                                        updated[i] = { ...sec, content: e.target.value };
                                        onChange({ ...value, sections: updated });
                                    }}
                                    className="w-full bg-white/[0.02] border border-white/[0.06] rounded px-2.5 py-1 text-xs text-zinc-300"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
