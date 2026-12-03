interface TornEdgeDividerProps {
  fill?: string;
  underlayFill?: string;
  flip?: boolean;
  className?: string;
}

/**
 * Divisor de borda rasgada em papel artesanal (deckled edge) para transições de páginas internas.
 */
export function TornEdgeDivider({
  fill = '#F3ECE1',
  underlayFill = '#E6DAC7',
  flip = false,
  className = '',
}: TornEdgeDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-full overflow-hidden leading-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        className="block w-full h-10 sm:h-12 lg:h-16"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill={underlayFill}
          fillOpacity="0.45"
          d="M0,38 L22,32 L42,36 L64,28 L86,33 L108,25 L132,30 L156,24 L180,29 L204,22 L228,27 L254,31 L278,24 L302,28 L328,21 L354,27 L378,32 L404,26 L428,29 L454,22 L478,26 L504,20 L530,25 L556,30 L582,24 L608,28 L634,21 L660,26 L686,19 L712,25 L738,29 L764,23 L790,28 L816,22 L842,26 L868,20 L894,25 L920,31 L946,25 L972,29 L998,22 L1024,27 L1050,21 L1076,26 L1102,20 L1128,25 L1154,30 L1180,25 L1206,29 L1232,23 L1258,28 L1284,21 L1310,27 L1336,31 L1362,26 L1388,30 L1414,24 L1440,28 L1440,64 L0,64 Z"
        />
        <path
          fill={fill}
          d="M0,34 L18,30 L34,35 L52,27 L71,32 L89,24 L106,29 L126,22 L145,28 L164,21 L182,26 L203,31 L222,25 L241,29 L260,23 L278,19 L298,25 L317,22 L338,28 L356,33 L376,27 L395,31 L416,24 L436,20 L455,26 L474,23 L494,29 L513,25 L534,18 L554,24 L573,21 L593,27 L614,32 L633,26 L652,29 L673,22 L693,17 L712,23 L731,20 L752,26 L771,31 L792,25 L811,29 L830,23 L851,18 L871,24 L890,21 L911,28 L930,33 L950,27 L969,30 L990,23 L1009,19 L1029,25 L1048,22 L1069,28 L1088,24 L1109,18 L1128,23 L1148,20 L1168,26 L1188,31 L1208,26 L1228,30 L1248,24 L1268,19 L1288,25 L1308,22 L1328,28 L1348,32 L1368,27 L1388,31 L1408,25 L1426,29 L1440,26 L1440,64 L0,64 Z"
        />
      </svg>
    </div>
  );
}
