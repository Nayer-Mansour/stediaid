import Svg, { Circle, Path, Rect, Text } from 'react-native-svg';

import { D, VIEWBOX } from './diagram-colors';

/** Top-down view of a chest, with a target on the lower half of the breastbone. */
export function HandPositionDiagram() {
  return (
    <Svg width="100%" height="100%" viewBox={VIEWBOX}>
      {/* Head and torso */}
      <Circle cx={120} cy={22} r={16} fill={D.body} stroke={D.ink} strokeWidth={2} />
      <Path
        d="M56 62 Q56 44 78 44 L162 44 Q184 44 184 62 L178 156 L62 156 Z"
        fill={D.body}
        stroke={D.ink}
        strokeWidth={2}
      />
      {/* Breastbone */}
      <Rect x={114} y={56} width={12} height={66} rx={6} fill={D.white} stroke={D.muted} strokeWidth={2} />
      {/* Target on the lower half */}
      <Circle cx={120} cy={104} r={20} fill="none" stroke={D.highlight} strokeWidth={3} />
      <Circle cx={120} cy={104} r={9} fill={D.highlight} />
      {/* Label */}
      <Path d="M144 104 L188 104" stroke={D.highlight} strokeWidth={2} />
      <Text x={192} y={100} fontSize={12} fontWeight="bold" fill={D.highlight}>
        Lower
      </Text>
      <Text x={192} y={114} fontSize={12} fontWeight="bold" fill={D.highlight}>
        half
      </Text>
    </Svg>
  );
}
