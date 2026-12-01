"use client";

export default function Snowfall() {
  const snowflakeCount = 90;

  return (
    <div className="snowfall" aria-hidden="true">
      {Array.from({ length: snowflakeCount }, (_, i) => {
        const size = 2 + ((i * 17) % 41) / 10;
        const left = ((i * 137) % 1000) / 10;
        const duration = 7 + ((i * 13) % 90) / 10;
        const delay = -((i * 19) % 160) / 10;
        const opacity = 0.4 + ((i * 7) % 6) / 10;

        return (
          <span
            key={i}
            className="snowflake"
            style={{
              left: `${left}%`,
              width: `${size}px`,
              height: `${size}px`,
              opacity,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}

      <style jsx>{`
        .snowfall {
          position: fixed;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 90;
        }

        .snowflake {
          position: absolute;
          top: -10px;
          background: white;
          border-radius: 50%;
          box-shadow: 0 0 2px rgba(120, 130, 140, 0.4);
          animation-name: snowfall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes snowfall {
          0% {
            transform: translate3d(0, -10px, 0);
          }
          25% {
            transform: translate3d(15px, 25vh, 0);
          }
          50% {
            transform: translate3d(-15px, 50vh, 0);
          }
          75% {
            transform: translate3d(15px, 75vh, 0);
          }
          100% {
            transform: translate3d(0, calc(100vh + 20px), 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .snowfall {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}