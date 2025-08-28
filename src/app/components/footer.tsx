export default function footer() {
  return (
    <footer className="w-full bg-[#1a1a1a] text-gray-400 py-6 mt-10">
      <div className="max-w-6xl mx-auto flex justify-center px-6">
        <div className="text-sm text-center">
          &copy; {new Date().getFullYear()} InkWorld. Бүх эрх хуулиар хамгаалагдсан.
        </div>
      </div>
    </footer>
  );
}
