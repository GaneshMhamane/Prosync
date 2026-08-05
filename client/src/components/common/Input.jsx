
export default function Input({
  label,
  type = "text",
  placeholder,
  register,
  name,
  validation = {},
  errors,
  icon,
}) {
  return (
    <div className="mb-5">
      <label className="block mb-2 text-sm font-semibold text-gray-700">
        {label}
      </label>

      <div className="relative">
        {icon && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </span>
        )}

        <input
          type={type}
          placeholder={placeholder}
          {...register(name, validation)}
          className={`w-full rounded-xl border px-4 py-3 transition-all duration-300 outline-none
          ${
            icon ? "pl-12" : ""
          }
          ${
            errors?.[name]
              ? "border-red-500 focus:ring-2 focus:ring-red-300"
              : "border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          }`}
        />
      </div>

      {errors?.[name] && (
        <p className="mt-2 text-sm text-red-500">
          {errors[name].message}
        </p>
      )}
    </div>
  );
}