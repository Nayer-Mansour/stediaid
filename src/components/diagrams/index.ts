import type { ComponentType } from 'react';

import type { DiagramId } from '@/content/types';

import { ArmsStraightDiagram } from './arms-straight';
import { DefibrillatorDiagram } from './defibrillator';
import { HandPositionDiagram } from './hand-position';
import { PushDepthDiagram } from './push-depth';

/**
 * Maps the diagram names used in guide content to their components.
 * Content files only name a diagram; they never import UI code.
 */
export const DIAGRAMS: Record<DiagramId, ComponentType> = {
  armsStraight: ArmsStraightDiagram,
  defibrillator: DefibrillatorDiagram,
  handPosition: HandPositionDiagram,
  pushDepth: PushDepthDiagram,
};
