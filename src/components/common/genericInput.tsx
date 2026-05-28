import type { JSX } from "react";

type GenericInputProps = {
  icon?: JSX.Element;
  label: string;
  type: string;
  placeholder: string;
};

export function GenericInput({
  icon,
  label,
  type,
  placeholder,
}: GenericInputProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>

      <div className="flex items-center border gap-2 border-gray-300 rounded-lg px-2">
        {icon}

        <input
          type={type}
          placeholder={placeholder}
          className="w-full py-3 outline-none"
        />
      </div>
    </div>
  );
}
