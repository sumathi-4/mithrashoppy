const Button = ({
  children,
  className = "",
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 rounded-xl bg-black text-white hover:opacity-90 transition-all duration-300 cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;