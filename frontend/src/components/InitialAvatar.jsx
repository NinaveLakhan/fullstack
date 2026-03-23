export default function InitialAvatar({ name, size = 96 }) {
  const letter = name?.charAt(0)?.toUpperCase() || "U";

  // Generate color from letter (consistent)
  const colors = [
    "bg-indigo-500",
    "bg-pink-500",
    "bg-green-500",
    "bg-yellow-500",
    "bg-purple-500",
    "bg-blue-500",
  ];

  const colorIndex = letter.charCodeAt(0) % colors.length;

  return (
    <div
      className={`${colors[colorIndex]} flex items-center justify-center rounded-full text-white font-bold`}
      style={{
        width: size,
        height: size,
        fontSize: size / 2,
      }}
    >
      {letter}
    </div>
  );
}
