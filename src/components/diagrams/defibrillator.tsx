import Svg, { Path, Rect, Text } from 'react-native-svg';

import { D, VIEWBOX } from './diagram-colors';

/** A defibrillator (AED) with its two pads. */
export function DefibrillatorDiagram() {
  return (
    <Svg width="100%" height="100%" viewBox={VIEWBOX}>
      {/* Device */}
      <Rect x={70} y={20} width={100} height={84} rx={14} fill={D.fill} stroke={D.ink} strokeWidth={2} />
      <Path d="M126 34 L104 66 L120 66 L112 92 L138 56 L122 56 L130 34 Z" fill={D.highlight} />
      <Text x={104} y={124} fontSize={16} fontWeight="bold" fill={D.ink}>
        AED
      </Text>
      {/* Wires */}
      <Path d="M80 104 Q60 130 40 128" fill="none" stroke={D.muted} strokeWidth={3} />
      <Path d="M160 104 Q180 130 200 128" fill="none" stroke={D.muted} strokeWidth={3} />
      {/* Pads */}
      <Rect x={12} y={118} width={34} height={26} rx={6} fill={D.white} stroke={D.ink} strokeWidth={2} />
      <Rect x={194} y={118} width={34} height={26} rx={6} fill={D.white} stroke={D.ink} strokeWidth={2} />
    </Svg>
  );
}
