import raw from '../data/profile.yaml?raw';
import { parse } from 'yaml';

/** All site content lives in src/data/profile.yaml (content as data: reuse and renewal). */
export const profile = parse(raw) as any;
