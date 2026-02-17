interface AddLegButtonProps {
  label: string;
  disabled?: boolean;
  onClick?: () => void;
}

export const AddLegButton = ({
  label,
  disabled,
  onClick,
}: AddLegButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        px-3 py-1 text-sm rounded border
        transition
        ${
          disabled
            ? "opacity-40 cursor-not-allowed border-zinc-700 text-zinc-500"
            : "border-zinc-600 hover:border-zinc-400 hover:bg-zinc-800"
        }
      `}
    >
      {label}
    </button>
  );
};
