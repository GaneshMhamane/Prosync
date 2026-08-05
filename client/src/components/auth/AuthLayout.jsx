export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-neutral-50">

      {/* Left Side */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-neutral-900 via-neutral-900 to-orange-600 text-white p-16 flex-col justify-between">

        <div>
          <h1 className="text-4xl font-bold">
            TaskHub 🚀
          </h1>

          <p className="mt-5 text-lg leading-8 text-neutral-300">
            Plan projects, manage teams and track every task
            from one beautiful workspace.
          </p>
        </div>

        <div>
          <img
            src="/logo.png"
            alt="Project"
            className="w-80 mx-auto"
          />
        </div>

        <div className="text-sm text-neutral-400">
          © 2026 TaskHub
        </div>

      </div>

      {/* Right Side */}

      <div className="flex-1 flex items-center justify-center p-8">

        {children}

      </div>

    </div>
  );
}