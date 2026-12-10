import Svg, { Line, Path, Rect, Text } from 'react-native-svg';

import { D, VIEWBOX } from './diagram-colors';

/** Push down 5 to 6 cm, then let the chest come all the way back up. */
export function PushDepthDiagram() {
  return (
    <Svg width="100%" height="100%" viewBox={VIEWBOX}>
      {/* Left: pushing down */}
      <Rect x={34} y={94} width={52} height={22} rx={11} fill={D.fill} stroke={D.ink} strokeWidth={2} />
      <Path d="M10 120 Q60 112 110 120 L110 156 L10 156 Z" fill={D.body} stroke={D.ink} strokeWidth={2} />
      <Line x1={60} y1={30} x2={60} y2={64} stroke={D.highlight} strokeWidth={5} strokeLinecap="round" />
      <Path d="M48 56 L60 70 L72 56" fill="none" stroke={D.highlight} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <Text x={30} y={20} fontSize={14} fontWeight="bold" fill={D.highlight}>
        5–6 cm
      </Text>

      {/* Right: letting the chest come back up */}
      <Rect x={154} y={74} width={52} height={22} rx={11} fill={D.white} stroke={D.ink} strokeWidth={2} />
      <Path d="M130 104 Q180 88 230 104 L230 156 L130 156 Z" fill={D.body} stroke={D.ink} strokeWidth={2} />
      <Line x1={180} y1={20} x2={180} y2={52} stroke={D.ink} strokeWidth={5} strokeLinecap="round" />
      <Path d="M168 30 L180 16 L192 30" fill="none" stroke={D.ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <Text x={200} y={36} fontSize={12} fontWeight="bold" fill={D.ink}>
        Let it
      </Text>
      <Text x={200} y={50} fontSize={12} fontWeight="bold" fill={D.ink}>
        rise
      </Text>
    </Svg>
  );
}
