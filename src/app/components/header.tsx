export default function header() {
  return (
    <header className="w-full flex items-center justify-between bg-[#1a1a1a] px-6 py-3">
      {/* Logo */}
      <div>
        <p className="text-red-500 font-bold text-lg">InkWorld</p>
      </div>

      {/* Search */}
    <div className="flex flex-1 justify-center px-6">
        <input
            type="text"
            placeholder="Хайх..."
            className="w-full max-w-md rounded-full bg-[#2a2a2a] px-4 py-2 text-sm text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
        />
    </div>

      {/* Profile image */}
      <div>
        <img
          src="https://i.pravatar.cc/40" 
          alt="profile"   
          className="w-10 h-10 rounded-full object-cover"
        />
      </div>
    </header>
  );
}

