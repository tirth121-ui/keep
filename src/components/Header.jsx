import {
  Menu,
  Search,
  RefreshCw,
  LayoutGrid,
  Settings,
  Grid2x2,
} from "lucide-react";

function Header({
  search,
  setSearch,
  sidebarOpen,
  setSidebarOpen,
}) {
  return (
    <header className="sticky top-0 z-50 bg-[#202124] border-b border-gray-700 h-16 flex items-center justify-between px-6">

      {/* Left */}
      <div className="flex items-center gap-3">

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-full hover:bg-[#3c4043] transition"
        >
          <Menu className="text-gray-300" size={24} />
        </button>

        <div className="flex items-center gap-3">

          <img
            src="https://www.gstatic.com/images/branding/product/2x/keep_2020q4_48dp.png"
            alt="Keep"
            className="w-10 h-10"
          />

          <h1 className="hidden md:block text-2xl text-gray-200">
            Keep
          </h1>

        </div>

      </div>

      {/* Search */}
      <div className="hidden md:flex items-center bg-[#2d2e30] w-[45%] rounded-lg px-5 py-3">

        <Search className="text-gray-400" size={22} />

        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent outline-none ml-4 flex-1 text-gray-200 placeholder:text-gray-400"
        />

      </div>

      {/* Right */}
      <div className="flex items-center gap-2">

        <button className="p-2 rounded-full hover:bg-[#3c4043]">
          <RefreshCw className="text-gray-300" size={21} />
        </button>

        <button className="p-2 rounded-full hover:bg-[#3c4043]">
          <LayoutGrid className="text-gray-300" size={21} />
        </button>

        <button className="p-2 rounded-full hover:bg-[#3c4043]">
          <Settings className="text-gray-300" size={21} />
        </button>

        <button className="p-2 rounded-full hover:bg-[#3c4043]">
          <Grid2x2 className="text-gray-300" size={21} />
        </button>

        <div className="w-10 h-10 rounded-full bg-yellow-500 text-black flex items-center justify-center font-bold cursor-pointer">
          T
        </div>

      </div>

    </header>
  );
}

export default Header;