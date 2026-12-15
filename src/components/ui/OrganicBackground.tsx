type Shape = {
  top: string;
  middle: string;
  bottom: string;
};

const wideShape: Shape = {
  top: "M30 200C30 90 130 40 330 22C560 0 800 10 900 70C965 110 970 160 970 200Z",
  middle:
    "M30 0C30 200 5 300 5 480C5 700 40 800 40 1000H960C960 850 995 800 995 600C995 400 970 250 970 0Z",
  bottom: "M40 0C40 90 110 150 260 175C440 203 680 195 800 150C920 105 960 60 960 0Z",
};

const narrowShape: Shape = {
  top: "M20 200C20 90 70 40 190 30C380 12 480 55 650 42C780 32 850 10 900 45C960 85 980 130 980 200Z",
  middle:
    "M20 0C20 120 45 160 45 300C45 440 8 480 8 620C8 780 20 860 20 1000H980C980 880 955 840 955 700C955 560 992 500 992 340C992 200 980 160 980 0Z",
  bottom:
    "M20 0C20 110 50 165 150 178C320 200 430 150 600 162C760 173 860 195 920 150C965 115 980 70 980 0Z",
};

type ShapeLayerProps = {
  shape: Shape;
  capClassName: string;
  className: string;
};

/** O topo e a base têm altura fixa e só o meio estica, para as curvas não deformarem. */
function ShapeLayer({ shape, capClassName, className }: ShapeLayerProps) {
  return (
    <div aria-hidden="true" className={`absolute inset-0 -z-10 flex-col ${className}`}>
      <svg
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
        fill="currentColor"
        className={`w-full shrink-0 ${capClassName}`}
      >
        <path d={shape.top} />
      </svg>

      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        fill="currentColor"
        className="-my-px min-h-0 w-full flex-1"
      >
        <path d={shape.middle} />
      </svg>

      <svg
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
        fill="currentColor"
        className={`w-full shrink-0 ${capClassName}`}
      >
        <path d={shape.bottom} />
      </svg>
    </div>
  );
}

/** Forma orgânica que acompanha a altura do conteúdo, com um desenho para cada tamanho de tela. */
export default function OrganicBackground({ className = "" }: { className?: string }) {
  return (
    <>
      <ShapeLayer
        shape={narrowShape}
        capClassName="h-24"
        className={`flex md:hidden ${className}`}
      />
      <ShapeLayer shape={wideShape} capClassName="h-48" className={`hidden md:flex ${className}`} />
    </>
  );
}
