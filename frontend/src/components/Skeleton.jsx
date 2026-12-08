import React from 'react';

export function SkeletonBox({ className = '' }) {
  return <div className={`pulaa-skeleton rounded-xl ${className}`} aria-hidden="true" />;
}

export function ServiceCatalogueSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-3xl p-6 bg-[#1D0233] border border-[#450F73] space-y-5 shadow-xl"
        >
          <div className="flex items-start justify-between gap-4">
            <SkeletonBox className="w-12 h-12 rounded-2xl" />
            <SkeletonBox className="w-28 h-5 rounded-full" />
          </div>
          <div className="space-y-2.5">
            <SkeletonBox className="w-3/4 h-6" />
            <SkeletonBox className="w-full h-4" />
            <SkeletonBox className="w-5/6 h-4" />
          </div>
          <div className="pt-2 border-t border-[#450F73]/60 flex items-end justify-between">
            <div className="space-y-1.5">
              <SkeletonBox className="w-20 h-7" />
              <SkeletonBox className="w-28 h-3" />
            </div>
            <SkeletonBox className="w-24 h-4" />
          </div>
          <div className="space-y-2">
            <SkeletonBox className="w-full h-3.5" />
            <SkeletonBox className="w-11/12 h-3.5" />
            <SkeletonBox className="w-4/5 h-3.5" />
          </div>
          <div className="flex gap-2.5 pt-2">
            <SkeletonBox className="flex-1 h-10 rounded-xl" />
            <SkeletonBox className="w-24 h-10 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DashboardOrdersSkeleton({ rows = 3 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          className="p-4 sm:p-5 rounded-2xl bg-[#1D0233] border border-[#450F73] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3.5 flex-1">
            <SkeletonBox className="w-11 h-11 rounded-xl shrink-0" />
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <SkeletonBox className="w-20 h-4" />
                <SkeletonBox className="w-28 h-5 rounded-full" />
              </div>
              <SkeletonBox className="w-1/2 h-5" />
              <SkeletonBox className="w-2/3 h-3.5" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <SkeletonBox className="w-20 h-6" />
            <SkeletonBox className="w-28 h-9 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function AdminTableSkeleton({ rows = 4 }) {
  return (
    <div className="space-y-3 p-4">
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          className="p-4 rounded-2xl bg-[#140124] border border-[#450F73] flex flex-col md:flex-row md:items-center justify-between gap-3"
        >
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2">
              <SkeletonBox className="w-24 h-4" />
              <SkeletonBox className="w-32 h-5 rounded-full" />
            </div>
            <SkeletonBox className="w-2/3 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <SkeletonBox className="w-28 h-8 rounded-xl" />
            <SkeletonBox className="w-24 h-8 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}
