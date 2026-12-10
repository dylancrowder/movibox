export default function TestPage() {
  return (
    <main className="relative min-h-screen w-[80%] items-center jus bg-white">

      <div className="h-[50vh] bg-blue-500 md:h-[50vh]" />
      <div className="hidden md:block h-[50vh] bg-red-500" />

      <div className="flex flex-col items-center gap-4 py-8 md:absolute md:inset-0 md:flex-row md:justify-center md:py-0">
        <div className="w-[90%] md:w-[30%] h-40 bg-green-500">1</div>
        <div className="w-[90%] md:w-[30%] h-40 bg-green-500">2</div>
        <div className="w-[90%] md:w-[30%] h-40 bg-green-500">3</div>
      </div>

    </main>
  );
}