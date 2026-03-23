export default function InitialAvatar({ name = "U", size = 128 }) {
  const letter = name.charAt(0).toUpperCase();

  const colors = [
    "bg-indigo-500",
    "bg-pink-500",
    "bg-green-500",
    "bg-yellow-500",
    "bg-purple-500",
    "bg-blue-500",
  ];

  const color = colors[letter.charCodeAt(0) % colors.length];

  return (
    <div
      className={`${color} rounded-full flex items-center justify-center text-white font-bold`}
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
