export default function Button({ children, onClick, className }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 ${className}`}
    >
      {children}
    </button>
  );
}
