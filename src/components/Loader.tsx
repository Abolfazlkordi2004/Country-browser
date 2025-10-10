// Loading

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-lg text-muted-foreground">Loading...</p>
    </div>
  );
}
