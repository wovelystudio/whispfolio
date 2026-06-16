export default function WispMascot({ size = 180 }: { size?: number }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size * 1.2 }}>
      {/* Glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full opacity-40"
        style={{
          width: size * 0.7,
          height: size * 0.14,
          background: "radial-gradient(ellipse, rgba(79,140,255,0.5) 0%, transparent 70%)",
          animation: "wisp-float 3s ease-in-out infinite reverse",
        }}
      />

      {/* Blob body */}
      <div
        className="animate-wisp-float relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <div
          className="animate-wisp-morph absolute inset-0"
          style={{
            background: "linear-gradient(145deg, #7BB8FF 0%, #4F8CFF 40%, #3B6FD4 100%)",
            boxShadow: `
              0 0 ${size * 0.33}px rgba(79,140,255,0.5),
              0 0 ${size * 0.56}px rgba(79,140,255,0.2),
              inset 0 -${size * 0.11}px ${size * 0.17}px rgba(0,0,0,0.1),
              inset 0 ${size * 0.11}px ${size * 0.17}px rgba(255,255,255,0.2)
            `,
          }}
        />

        {/* Face */}
        <div className="relative z-10 flex flex-col items-center" style={{ marginTop: -size * 0.06 }}>
          {/* Eyes */}
          <div className="flex gap-5 mb-2">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="animate-wisp-blink bg-white rounded-full flex items-center justify-center shadow-md"
                style={{ width: size * 0.11, height: size * 0.11 }}
              >
                <div
                  className="bg-[#1E3A6E] rounded-full"
                  style={{ width: size * 0.05, height: size * 0.05 }}
                />
              </div>
            ))}
          </div>
          {/* Cheeks */}
          <div className="flex gap-6">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="rounded-full"
                style={{
                  width: size * 0.09,
                  height: size * 0.05,
                  background: "rgba(255,160,160,0.45)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
