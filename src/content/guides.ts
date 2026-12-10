import { BLEEDING_GUIDE } from '@/content/bleeding';
import { CHOKING_GUIDE } from '@/content/choking';
import { CPR_GUIDE } from '@/content/cpr';
import { RECOVERY_POSITION_GUIDE } from '@/content/recovery-position';
import type { Guide } from '@/content/types';

/** Shown at the top of every guide, because it applies to every step. */
export const CALL_REMINDER =
  'Put your phone on speaker. Follow the call handler first: their instructions come before this guide.';

/** Every guide, in the order shown on the home screen. */
export const GUIDES: Guide[] = [CPR_GUIDE, CHOKING_GUIDE, BLEEDING_GUIDE, RECOVERY_POSITION_GUIDE];

/** Finds a guide by its id (from the URL), or undefined if there isn't one. */
export function findGuide(id: string | undefined): Guide | undefined {
  return GUIDES.find((guide) => guide.id === id);
}
