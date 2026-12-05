"use client";

export default function ViewLimitSelector({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
      Maximum views
      <select value={value} onChange={(event) => onChange(event.target.value)} className="h-11 rounded-lg border border-slate-300 bg-white px-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100">
        <option value="">Unlimited views</option>
        <option value="1">1 view</option>
        <option value="5">5 views</option>
        <option value="10">10 views</option>
        <option value="25">25 views</option>
        <option value="50">50 views</option>
      </select>
    </label>
  );
}
