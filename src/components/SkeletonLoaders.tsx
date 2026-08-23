'use client';

import React from 'react';

export function KPICardSkeleton() {
  return (
    <div className="p-5 rounded-3xl border border-slate-200/80 bg-white shadow-2xs animate-pulse">
      <div className="flex items-center justify-between mb-3">
        <div className="h-4 bg-slate-100 rounded w-1/2"></div>
        <div className="w-9 h-9 rounded-xl bg-slate-100"></div>
      </div>
      <div className="h-8 bg-slate-100 rounded w-1/3 mb-2"></div>
      <div className="h-3 bg-slate-50 rounded w-3/4"></div>
    </div>
  );
}

export function TableRowSkeleton() {
  return (
    <tr className="animate-pulse border-b border-slate-100">
      <td className="p-4"><div className="h-6 w-6 rounded-full bg-slate-100"></div></td>
      <td className="p-4"><div className="h-4 w-28 bg-slate-100 rounded"></div></td>
      <td className="p-4"><div className="h-4 w-64 bg-slate-100 rounded"></div></td>
      <td className="p-4"><div className="h-4 w-20 bg-slate-100 rounded"></div></td>
      <td className="p-4"><div className="h-6 w-20 bg-slate-100 rounded-full"></div></td>
      <td className="p-4"><div className="h-4 w-16 bg-slate-100 rounded"></div></td>
      <td className="p-4"><div className="h-6 w-12 bg-slate-100 rounded-full"></div></td>
      <td className="p-4"><div className="h-6 w-24 bg-slate-100 rounded-full"></div></td>
      <td className="p-4"><div className="h-8 w-16 bg-slate-100 rounded-xl"></div></td>
    </tr>
  );
}

export function MapSkeleton() {
  return (
    <div className="w-full h-full min-h-[520px] rounded-3xl border border-slate-200/80 bg-slate-50 animate-pulse flex flex-col items-center justify-center p-6 text-slate-400">
      <div className="w-12 h-12 rounded-full bg-slate-200/80 mb-3"></div>
      <div className="h-4 bg-slate-200/80 rounded w-48 mb-2"></div>
      <div className="h-3 bg-slate-200/80 rounded w-32"></div>
    </div>
  );
}
