import { useState } from "react"

function Login() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const [loggedIn, setLoggedIn] = useState(false)

  function handleLogin(event) {
    event.preventDefault()

    const cleanUsername = username.trim()

    if (cleanUsername === "" && password === "") {
      setMessage("Please enter username and password.")
      setLoggedIn(false)
    } else if (cleanUsername === "") {
      setMessage("Please enter your username.")
      setLoggedIn(false)
    } else if (password === "") {
      setMessage("Please enter your password.")
      setLoggedIn(false)
    } else if (cleanUsername === "admin" && password === "12345") {
      setMessage("Login successful!")
      setLoggedIn(true)
    } else {
      setMessage("Invalid username or password.")
      setLoggedIn(false)
    }
  }

  function handleLogout() {
    setUsername("")
    setPassword("")
    setMessage("")
    setLoggedIn(false)
  }

  function handleUsernameChange(event) {
    setUsername(event.target.value)
    if (message) setMessage("")
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value)
    if (message) setMessage("")
  }

  return (
    <section className="min-h-screen bg-slate-100 px-4 py-16 sm:px-6">
      <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
        <div className="bg-orange-500 px-7 py-6 text-white">
          <h1 className="text-2xl font-bold">
            Login Authentication
          </h1>

          <p className="mt-1 text-base text-orange-100">
            Activity 1
          </p>
        </div>

        {!loggedIn ? (
          <form onSubmit={handleLogin} className="p-7">
            <div>
              <label
                htmlFor="username"
                className="mb-2 block font-semibold text-slate-800"
              >
                Username
              </label>

              <input
                id="username"
                type="text"
                value={username}
                onChange={handleUsernameChange}
                placeholder="Enter username"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="password"
                className="mb-2 block font-semibold text-slate-800"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={handlePasswordChange}
                placeholder="Enter password"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {message && (
              <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-5 py-3 text-sm text-red-600">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="mt-5 w-full rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-orange-600"
            >
              Login
            </button>

            <p className="mt-5 text-center text-sm text-slate-400">
              Sample credentials — Username: admin, Password: 12345
            </p>
          </form>
        ) : (
          <div className="p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-2xl font-bold text-green-600">
              ✓
            </div>

            <h2 className="mt-5 text-2xl font-bold text-slate-800">
              Welcome, {username.trim()}!
            </h2>

            <p className="mt-2 text-green-600">
              Login successful!
            </p>

            <button
              type="button"
              onClick={handleLogout}
              className="mt-6 w-full rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default Login