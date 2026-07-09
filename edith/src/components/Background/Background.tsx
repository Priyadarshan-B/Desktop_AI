export default function Background() {
  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#2563eb22_0%,transparent_55%)]" />

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="absolute inset-0 bg-black/40" />
    </>
  );
}