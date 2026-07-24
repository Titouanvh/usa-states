export default function Loading() {
  return (
    <div className="flex flex-col gap-8 animate-pulse">
      <div className="h-10 w-72 rounded-lg bg-slate-800" />
      <div className="h-4 w-96 rounded-lg bg-slate-800" />
      <div className="h-[500px] rounded-xl bg-slate-800" />
    </div>
  );
}
