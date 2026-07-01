import { useState } from "react";

export default function SearchBar({ onSearch }) {

  const [username, setUsername] = useState("");

  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xl">

      <input
        className="flex-1 p-3 rounded-lg text-white"
        placeholder="Enter GitHub Username"
        value={username}
        onChange={(e)=>setUsername(e.target.value)}
      />

      <button
        onClick={()=>onSearch(username)}
        className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Search
      </button>

    </div>
  );
}