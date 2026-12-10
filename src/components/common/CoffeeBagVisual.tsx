import type { ProductCategory, RoastLevel } from '../../types/roastery';

interface CoffeeBagVisualProps {
  name: string;
  category: ProductCategory;
  roastLevel: RoastLevel;
  bagColor: 'espresso' | 'cream' | 'kraft';
}

export function CoffeeBagVisual({
  name,
  category,
  roastLevel,
  bagColor,
}: CoffeeBagVisualProps) {
  const palette =
    bagColor === 'espresso'
      ? {
          body: '#3E2723',
          fold: '#2C1B18',
          labelBg: '#FCFBF9',
          labelText: '#3E2723',
          accent: '#D99B52',
          stroke: '#5C3C35',
        }
      : bagColor === 'kraft'
        ? {
            body: '#C8A882',
            fold: '#AD8D67',
            labelBg: '#3E2723',
            labelText: '#FAF7F4',
            accent: '#D99B52',
            stroke: '#9B7B56',
          }
        : {
            body: '#FCFBF9',
            fold: '#EFE7DC',
            labelBg: '#3E2723',
            labelText: '#FAF7F4',
            accent: '#D99B52',
            stroke: '#DDD1C3',
          };

  const shortSeries = category.includes('Premium')
    ? 'PREMIUM BLEND'
    : category.includes('Komersial Espresso')
      ? 'KOMERSIAL BLEND'
      : 'ROBUSTA';

  return (
    <div className="w-full h-36 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] flex items-center justify-center p-2.5 overflow-hidden">
      <svg
        viewBox="0 0 120 130"
        className="h-full w-auto drop-shadow-xs"
        role="img"
        aria-label={`Kemasan kopi ${name}`}
      >
        {/* Top pouch seal */}
        <path
          d="M28 10 L92 10 L95 24 L25 24 Z"
          fill={palette.fold}
          stroke={palette.stroke}
          strokeWidth="1.5"
        />
        <line x1="27" y1="16" x2="93" y2="16" stroke={palette.stroke} strokeWidth="1" opacity="0.5" />

        {/* Main gusset bag */}
        <path
          d="M25 24 L95 24 L100 116 Q100 122 93 122 L27 122 Q20 122 20 116 Z"
          fill={palette.body}
          stroke={palette.stroke}
          strokeWidth="1.5"
        />

        {/* Side gusset shadow */}
        <path d="M90 24 L95 24 L100 116 Q100 122 93 122 L89 122 Z" fill="#000000" opacity="0.06" />

        {/* Valve */}
        <circle cx="60" cy="34" r="3" fill={palette.stroke} opacity="0.45" />

        {/* Front label */}
        <rect
          x="29"
          y="42"
          width="62"
          height="64"
          rx="5"
          fill={palette.labelBg}
          stroke={palette.accent}
          strokeWidth="1"
        />

        {/* Accent stripe */}
        <rect x="29" y="42" width="62" height="5" rx="2" fill={palette.accent} />

        <text
          x="60"
          y="58"
          textAnchor="middle"
          fontSize="5.2"
          fontWeight="600"
          fill={palette.accent}
          fontFamily="Inter, sans-serif"
          letterSpacing="0.6"
        >
          PATAWI ROASTERY
        </text>
        {(() => {
          const words = name.trim().split(/\s+/);
          let line1 = '';
          let line2 = '';
          for (const w of words) {
            if (!line1) {
              line1 = w;
            } else if ((line1 + ' ' + w).length <= 13 && !line2) {
              line1 += ' ' + w;
            } else {
              line2 = line2 ? line2 + ' ' + w : w;
            }
          }
          const l1Size = line1.length > 13 ? '5.4' : '6.2';
          const l2Size = line2.length > 13 ? '5.2' : '5.9';
          return (
            <>
              <text
                x="60"
                y={line2 ? '70' : '74'}
                textAnchor="middle"
                fontSize={l1Size}
                fontWeight="700"
                fill={palette.labelText}
                fontFamily="Playfair Display, Georgia, serif"
              >
                {line1}
              </text>
              {line2 && (
                <text
                  x="60"
                  y="80"
                  textAnchor="middle"
                  fontSize={l2Size}
                  fontWeight="700"
                  fill={palette.labelText}
                  fontFamily="Playfair Display, Georgia, serif"
                >
                  {line2}
                </text>
              )}
            </>
          );
        })()}
        <text
          x="60"
          y="91"
          textAnchor="middle"
          fontSize="4.6"
          fill={palette.labelText}
          opacity="0.75"
          fontFamily="Inter, sans-serif"
        >
          {shortSeries}
        </text>
        <text
          x="60"
          y="99"
          textAnchor="middle"
          fontSize="4.5"
          fill={palette.accent}
          fontWeight="600"
          fontFamily="Inter, sans-serif"
        >
          {roastLevel}
        </text>
      </svg>
    </div>
  );
}
