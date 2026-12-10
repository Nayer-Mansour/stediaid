import Svg, { Circle, Line, Path, Rect, Text } from 'react-native-svg';

import { D, VIEWBOX } from './diagram-colors';

/**
 * Side view: rescuer kneeling beside the person, arms straight, shoulders
 * directly over the centre of the chest. The rescuer is drawn behind the
 * person's body, because in real life they kneel at the person's side.
 */
export function ArmsStraightDiagram() {
  return (
    <Svg width="100%" height="100%" viewBox={VIEWBOX}>
      {/* Floor */}
      <Line x1={0} y1={150} x2={240} y2={150} stroke={D.muted} strokeWidth={2} />

      {/* Rescuer (behind the person): lower leg, thigh, back */}
      <Path
        d="M70 138 L112 138 L128 102 L168 48"
        fill="none"
        stroke={D.ink}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={182} cy={30} r={13} fill={D.fill} stroke={D.ink} strokeWidth={2} />

      {/* Person lying on their back: legs, then torso, then head */}
      <Rect x={22} y={130} width={98} height={16} rx={8} fill={D.body} stroke={D.ink} strokeWidth={2} />
      <Rect x={116} y={122} width={84} height={26} rx={12} fill={D.body} stroke={D.ink} strokeWidth={2} />
      <Circle cx={213} cy={134} r={13} fill={D.body} stroke={D.ink} strokeWidth={2} />

      {/* Straight arms, from the shoulders down to the centre of the chest */}
      <Line x1={168} y1={48} x2={168} y2={120} stroke={D.highlight} strokeWidth={8} strokeLinecap="round" />

      {/* Labels */}
      <Text x={8} y={24} fontSize={13} fontWeight="bold" fill={D.highlight}>
        Shoulders over chest,
      </Text>
      <Text x={8} y={40} fontSize={13} fontWeight="bold" fill={D.highlight}>
        arms straight
      </Text>
    </Svg>
  );
}
