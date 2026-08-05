import { useState } from "react";
import { FaEye, FaEyeSlash, FaLock } from "react-icons/fa";

export default function PasswordInput({
  register,
  errors,
  name,
  validation = {},
}) {

  const [show, setShow] = useState(false);

  return (
    <div className="mb-5">

      <label className="block mb-2 font-semibold">
        Password
      </label>

      <div className="relative">

        <FaLock className="absolute left-4 top-4 text-gray-400" />

        <input
          type={show ? "text" : "password"}
          placeholder="Enter password"
          {...register(name, validation)}
          className="w-full rounded-xl border border-gray-300 pl-12 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-4 top-4 text-gray-500"
        >
          {show ? <FaEyeSlash /> : <FaEye />}
        </button>

      </div>

      {errors?.[name] && (
        <p className="text-red-500 text-sm mt-2">
          {errors[name].message}
        </p>
      )}

    </div>
  );
}