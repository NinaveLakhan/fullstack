import { useEffect, useState } from "react";
import { getOffers, createOffer, updateOffer, deleteOffer, toggleOffer } from "../../services/admin.service";
import {
  FiZap, FiPlus, FiEdit2, FiTrash2, FiToggleLeft, FiToggleRight, FiX, FiUpload,
} from "react-icons/fi";

const Tag = ({ children, color = "gray" }) => {
  const colors = {
    green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
    red:   "bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400",
    gray:  "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${colors[color]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${color === "green" ? "bg-emerald-500" : color === "red" ? "bg-rose-500" : "bg-gray-400"}`} />
      {children}
    </span>
  );
};

const Field = ({ label, children, span }) => (
  <div className={span ? "col-span-full" : ""}>
    {label && (
      <label className="block text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-1.5">
        {label}
      </label>
    )}
    {children}
  </div>
);

const inputClass =
  "w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 text-sm rounded-lg px-3 py-2.5 placeholder-gray-300 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 dark:focus:border-indigo-500 transition-all duration-200";

export default function OfferManager() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: "", category: "", description: "", discount: "", imageUrl: "",
    accentColor: "from-blue-400 to-cyan-300",
    gradient: "from-slate-900/20 via-gray-900/25 to-slate-800/20",
    ctaLink: "/shop", startsDate: "", startsTime: "", endsDate: "", endsTime: "",
    priority: 0, isActive: true, imageFile: null,
  });

  const load = async () => {
    setLoading(true);
    const data = await getOffers();
    setOffers(data.offers || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    const makeDateTime = (d, t) => (!d ? "" : `${d}T${t || "00:00"}`);
    const startsAt = makeDateTime(form.startsDate, form.startsTime);
    const endsAt   = makeDateTime(form.endsDate, form.endsTime);
    Object.entries(form).forEach(([k, v]) => {
      if (k === "imageFile" && v) fd.append("image", v);
      else if (v !== null && v !== undefined && k !== "imageFile" && !["startsDate","startsTime","endsDate","endsTime"].includes(k))
        fd.append(k, v);
    });
    if (startsAt) fd.append("startsAt", startsAt);
    if (endsAt)   fd.append("endsAt", endsAt);
    if (editing) await updateOffer(editing, fd);
    else         await createOffer(fd);
    resetForm();
    await load();
  };

  const resetForm = () => {
    setEditing(null);
    setForm({ title: "", category: "", description: "", discount: "", imageUrl: "", accentColor: "from-blue-400 to-cyan-300", gradient: "from-slate-900/20 via-gray-900/25 to-slate-800/20", ctaLink: "/shop", startsDate: "", startsTime: "", endsDate: "", endsTime: "", priority: 0, isActive: true, imageFile: null });
  };

  const edit = (o) => {
    setEditing(o._id);
    const fmt = (d) => {
      try {
        const dt = new Date(d);
        const pad = (n) => String(n).padStart(2, "0");
        return { date: `${dt.getFullYear()}-${pad(dt.getMonth()+1)}-${pad(dt.getDate())}`, time: `${pad(dt.getHours())}:${pad(dt.getMinutes())}` };
      } catch { return { date: "", time: "" }; }
    };
    const s = o.startsAt ? fmt(o.startsAt) : { date: "", time: "" };
    const en = o.endsAt ? fmt(o.endsAt) : { date: "", time: "" };
    setForm({ title: o.title||"", category: o.category||"", description: o.description||"", discount: o.discount||"", imageUrl: o.imageUrl||"", accentColor: o.accentColor||"from-blue-400 to-cyan-300", gradient: o.gradient||"from-slate-900/20 via-gray-900/25 to-slate-800/20", ctaLink: o.ctaLink||"/shop", startsDate: s.date, startsTime: s.time, endsDate: en.date, endsTime: en.time, priority: o.priority??0, isActive: o.isActive??true, imageFile: null });
  };

  const remove = async (id) => { await deleteOffer(id); await load(); };
  const toggle = async (id)  => { await toggleOffer(id); await load(); };
  const set    = (k, v)      => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-500/30">
            <FiZap size={15} className="text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-gray-900 dark:text-white leading-none">Offer Manager</h1>
            <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-0.5">
              {offers.length} offer{offers.length !== 1 ? "s" : ""} total
            </p>
          </div>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden transition-colors duration-300">
        {/* Card Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-md flex items-center justify-center ${editing ? "bg-amber-100 dark:bg-amber-500/15" : "bg-indigo-100 dark:bg-indigo-500/15"}`}>
              <FiPlus size={13} className={editing ? "text-amber-600 dark:text-amber-400" : "text-indigo-600 dark:text-indigo-400"} />
            </div>
            <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
              {editing ? "Edit Offer" : "New Offer"}
            </h2>
            {editing && (
              <span className="text-[11px] text-gray-400 dark:text-gray-500 italic ml-1">— editing existing record</span>
            )}
          </div>
          {editing && (
            <button onClick={resetForm} className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200">
              <FiX size={14} />
            </button>
          )}
        </div>

        {/* Form Body */}
        <form onSubmit={submit} className="p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Field label="Title">
            <input className={inputClass} placeholder="Summer Flash Sale" value={form.title} onChange={(e) => set("title", e.target.value)} required />
          </Field>
          <Field label="Category">
            <input className={inputClass} placeholder="Apparel, Tech…" value={form.category} onChange={(e) => set("category", e.target.value)} />
          </Field>
          <Field label="Discount">
            <input className={inputClass} placeholder="Up to 50% OFF" value={form.discount} onChange={(e) => set("discount", e.target.value)} />
          </Field>

          <Field label="Description" span>
            <textarea className={`${inputClass} resize-none`} rows={3} placeholder="Describe this offer…" value={form.description} onChange={(e) => set("description", e.target.value)} />
          </Field>

          <Field label="Accent Color">
            <input className={inputClass} placeholder="from-blue-400 to-cyan-300" value={form.accentColor} onChange={(e) => set("accentColor", e.target.value)} />
          </Field>
          <Field label="Gradient">
            <input className={inputClass} placeholder="from-slate-900/20 via-…" value={form.gradient} onChange={(e) => set("gradient", e.target.value)} />
          </Field>
          <Field label="CTA Link">
            <input className={inputClass} placeholder="/shop" value={form.ctaLink} onChange={(e) => set("ctaLink", e.target.value)} />
          </Field>

          <Field label="Start Date">
            <input type="date" className={inputClass} value={form.startsDate} onChange={(e) => set("startsDate", e.target.value)} />
          </Field>
          <Field label="Start Time">
            <input type="time" className={inputClass} value={form.startsTime} onChange={(e) => set("startsTime", e.target.value)} />
          </Field>
          <Field label="End Date">
            <input type="date" className={inputClass} value={form.endsDate} onChange={(e) => set("endsDate", e.target.value)} />
          </Field>
          <Field label="End Time">
            <input type="time" className={inputClass} value={form.endsTime} onChange={(e) => set("endsTime", e.target.value)} />
          </Field>
          <Field label="Priority">
            <input type="number" className={inputClass} placeholder="0" value={form.priority} onChange={(e) => set("priority", e.target.value)} />
          </Field>

          <Field label="Image URL">
            <input className={inputClass} placeholder="https://…" value={form.imageUrl} onChange={(e) => set("imageUrl", e.target.value)} />
          </Field>
          <Field label="Upload Image">
            <label className="flex items-center gap-2 cursor-pointer">
              <span className="flex-1 truncate bg-white dark:bg-gray-800 border border-dashed border-gray-300 dark:border-gray-700 hover:border-indigo-400 dark:hover:border-indigo-500 text-gray-400 dark:text-gray-500 text-sm rounded-lg px-3 py-2.5 transition-all duration-200 flex items-center gap-2">
                <FiUpload size={13} />
                {form.imageFile ? form.imageFile.name : "Choose file…"}
              </span>
              <input type="file" accept="image/*" className="hidden" onChange={(e) => set("imageFile", e.target.files?.[0] || null)} />
            </label>
          </Field>
          <Field label="Status">
            <div className="flex items-center gap-3 mt-1 cursor-pointer" onClick={() => set("isActive", !form.isActive)}>
              <div className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${form.isActive ? "bg-indigo-600" : "bg-gray-200 dark:bg-gray-700"}`}>
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${form.isActive ? "translate-x-5" : ""}`} />
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400 select-none">
                {form.isActive ? "Active" : "Inactive"}
              </span>
            </div>
          </Field>

          {/* Actions */}
          <div className="col-span-full flex items-center gap-3 pt-3 border-t border-gray-100 dark:border-gray-800">
            <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg shadow-md shadow-indigo-500/20 active:scale-95 transition-all duration-200">
              {editing ? "Save Changes" : "Create Offer"}
            </button>
            {editing && (
              <button type="button" onClick={resetForm} className="px-5 py-2.5 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 text-sm font-semibold rounded-lg transition-all duration-200">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Table Card */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden transition-colors duration-300">
        <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100 dark:border-gray-800">
          <div className="w-6 h-6 rounded-md bg-emerald-100 dark:bg-emerald-500/15 flex items-center justify-center">
            <FiZap size={13} className="text-emerald-600 dark:text-emerald-400" />
          </div>
          <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200">All Offers</h2>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2.5 py-12 text-gray-400 dark:text-gray-600 text-sm">
            <svg className="animate-spin w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Loading offers…
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  {["Title", "Discount", "Status", "Priority", "Actions"].map((h) => (
                    <th key={h} className={`px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 ${h === "Actions" ? "text-right" : "text-left"}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {offers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-12 text-center">
                      <FiZap size={28} className="mx-auto text-gray-300 dark:text-gray-700 mb-2" />
                      <p className="text-sm text-gray-400 dark:text-gray-500">No offers yet — create your first one above.</p>
                    </td>
                  </tr>
                ) : (
                  offers.map((o) => (
                    <tr key={o._id} className="hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors duration-150">
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-800 dark:text-gray-200 text-xs">{o.title}</p>
                        {o.category && <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-0.5">{o.category}</p>}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{o.discount}</span>
                      </td>
                      <td className="px-4 py-3">
                        <Tag color={o.isActive ? "green" : "red"}>
                          {o.isActive ? "Active" : "Inactive"}
                        </Tag>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs font-bold">
                          {o.priority}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => edit(o)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-500/20 transition-all duration-200"
                          >
                            <FiEdit2 size={11} /> Edit
                          </button>
                          <button
                            onClick={() => toggle(o._id)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg transition-all duration-200 ${
                              o.isActive
                                ? "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                                : "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-500/20"
                            }`}
                          >
                            {o.isActive ? <FiToggleLeft size={11} /> : <FiToggleRight size={11} />}
                            {o.isActive ? "Deactivate" : "Activate"}
                          </button>
                          <button
                            onClick={() => remove(o._id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-all duration-200"
                          >
                            <FiTrash2 size={11} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}