import { useState } from "react";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const searchUser = async (username) => {
    if (!username) return;

    setLoading(true);

    try {
      const res = await fetch(`https://api.github.com/users/${username}`);
      const data = await res.json();
      setUser(data);
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl">
        {/* Glass Card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-8 md:p-12">
          {/* Heading */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-indigo-600/20 mb-5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-10 h-10 text-white"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M8 0C3.58 0 0 3.58 0 8a8.013 8.013 0 005.47 7.59c.4.07.55-.17.55-.38v-1.49c-2.23.49-2.69-.95-2.69-.95-.36-.91-.89-1.15-.89-1.15-.73-.5.05-.49.05-.49.81.06 1.23.84 1.23.84.72 1.23 1.88.87 2.34.67.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.58.82-2.14-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.61 7.61 0 014 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.14 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.47v2.17c0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
            </div>

            <h1 className="text-5xl font-extrabold text-white">
              GitHub Profile Finder
            </h1>

            <p className="mt-3 text-slate-400">
              Search any GitHub user and explore their profile instantly.
            </p>
          </div>

          {/* Search */}
          <SearchBar onSearch={searchUser} />

          {/* Loading */}
          {loading && (
            <div className="flex justify-center mt-8">
              <div className="w-12 h-12 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
            </div>
          )}

          {/* Result */}
          {!loading && user && (
            <div className="mt-10 animate-fade-in">
              <ProfileCard user={user} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}