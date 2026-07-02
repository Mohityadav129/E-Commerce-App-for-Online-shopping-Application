import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1e293b] flex items-center justify-center px-6 py-24 sm:py-32 lg:px-8">

        <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-pink-500 opacity-30 blur-3xl rounded-full"></div>

        <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-blue-500 opacity-30 blur-3xl rounded-full"></div>

        <div className="relative z-10 text-center backdrop-blur-2xl bg-white/10 border border-white/20 shadow-[0_20px_80px_rgba(0,0,0,0.45)] rounded-[35px] px-10 py-16 max-w-2xl w-full">

          <div className="w-28 h-28 mx-auto rounded-full bg-white/10 border border-white/20 flex items-center justify-center shadow-lg backdrop-blur-md">
            <span className="text-5xl">
              🚫
            </span>
          </div>

          <p className="mt-8 text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-full w-24 mx-auto shadow-lg">
            404
          </p>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Page Not Found
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-300 max-w-lg mx-auto">
            Sorry, we couldn’t find the page you’re looking for.
            The page may have been removed or the link may be broken.
          </p>

          <div className="mt-12 flex items-center justify-center gap-x-6 max-[400px]:flex-col max-[400px]:gap-y-5">

            <Link
              href="/"
              className="rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300"
            >
              Go back home
            </Link>

            <Link
              href="#"
              className="text-sm font-semibold text-gray-200 hover:text-white hover:underline hover:underline-offset-4 transition"
            >
              Contact support
              <span aria-hidden="true">
                {" "}
                &rarr;
              </span>
            </Link>

          </div>
        </div>
      </main>
    </>
  );
}