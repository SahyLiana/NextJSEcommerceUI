import { Search } from "lucide-react";

function SearchBar() {
  return (
    <div className="hidden sm:flex items-center gap-2 rounded-md shadow-md ring-1 px-2 py-1 ring-gray-200">
      <Search className="w-4 h-4 text-gray-500" />
      <input
        id="search"
        placeholder="Search..."
        className="text-sm outline-0"
      />
    </div>
  );
}

export default SearchBar;
