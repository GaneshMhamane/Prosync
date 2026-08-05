export default function Button({
  children,
  loading = false,
  ...props
}) {
  return (
    <button
      {...props}
      disabled={loading}
      className="w-full rounded-xl bg-orange-600 hover:bg-orange-700 transition duration-300 py-3 text-white font-semibold shadow-lg disabled:opacity-60"
    >
      {loading ? "Please Wait..." : children}
    </button>
  );
}