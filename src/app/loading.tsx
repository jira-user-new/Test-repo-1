export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div
        className="rounded-container bg-card h-[28rem] w-full max-w-md animate-pulse"
        aria-label="Loading game"
      />
    </main>
  );
}
