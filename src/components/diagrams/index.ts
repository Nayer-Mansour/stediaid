import type { ComponentType } from 'react';

import type { DiagramId } from '@/content/types';

import { createImageDiagram } from './image-diagram';

/**
 * Maps the diagram names used in guide content to their components.
 * Content files only name a diagram; they never import UI code, and don't
 * need to know where an image came from. Image credits are in the content.
 */
export const DIAGRAMS: Record<DiagramId, ComponentType> = {
  handPosition: createImageDiagram(require('@/assets/images/cpr/hand-position.jpg')),
  lockedHands: createImageDiagram(require('@/assets/images/cpr/locked-hands.jpg')),
  armsStraight: createImageDiagram(require('@/assets/images/cpr/body-position.jpg')),
  pushDepth: createImageDiagram(require('@/assets/images/cpr/push-release.jpg')),
  defibrillator: createImageDiagram(require('@/assets/images/cpr/defibrillator.jpg')),
  recoveryArmOut: createImageDiagram(require('@/assets/images/recovery/recovery-arm-out.jpg')),
  recoveryHandKnee: createImageDiagram(require('@/assets/images/recovery/recovery-hand-knee.jpg')),
  recoveryRoll: createImageDiagram(require('@/assets/images/recovery/recovery-roll.jpg')),
  recoveryFinal: createImageDiagram(require('@/assets/images/recovery/recovery-final.jpg')),
  bleedingPressure: createImageDiagram(require('@/assets/images/bleeding/bleeding-pressure.jpg')),
  bleedingObject: createImageDiagram(require('@/assets/images/bleeding/bleeding-object.jpg')),
  chokingBackBlows: createImageDiagram(require('@/assets/images/choking/choking-back-blows.jpg')),
  chokingAbdominalThrusts: createImageDiagram(
    require('@/assets/images/choking/choking-abdominal-thrusts.jpg'),
  ),
};
