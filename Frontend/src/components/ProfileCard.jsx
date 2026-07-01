export default function ProfileCard({ user }) {

  if(user.message==="Not Found"){
    return(
      <p className="mt-8 text-red-500">
        User Not Found
      </p>
    )
  }

  return (

    <div className="bg-slate-800 rounded-xl p-6 mt-8 w-full max-w-xl">

      <div className="flex flex-col md:flex-row items-center gap-6">

        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-36 h-36 rounded-full"
        />

        <div>

          <h2 className="text-3xl font-bold">
            {user.name}
          </h2>

          <p className="text-gray-400">
            @{user.login}
          </p>

          <p className="mt-3">
            {user.bio}
          </p>

          <p className="mt-2">
            📍 {user.location || "Unknown"}
          </p>

        </div>

      </div>

      <div className="grid grid-cols-3 text-center mt-8">

        <div>
          <h3 className="font-bold">
            {user.public_repos}
          </h3>
          <p>Repos</p>
        </div>

        <div>
          <h3 className="font-bold">
            {user.followers}
          </h3>
          <p>Followers</p>
        </div>

        <div>
          <h3 className="font-bold">
            {user.following}
          </h3>
          <p>Following</p>
        </div>

      </div>

      <a
        href={user.html_url}
        target="_blank"
        className="block mt-8 bg-green-600 text-center py-3 rounded-lg"
      >
        Visit GitHub
      </a>

    </div>

  );
}