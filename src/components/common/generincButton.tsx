type GenericButtonProps = {
  text: string;
};

export function GenericButton({ text }: GenericButtonProps) {
  return (
    <button className="w-full rounded-lg bg-blue-600 py-3 text-white font-semibold hover:bg-blue-700">
      {text}
    </button>
  );
}
