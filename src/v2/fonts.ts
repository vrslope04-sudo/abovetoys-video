import {loadFont as loadBebas} from '@remotion/google-fonts/BebasNeue';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';

export const display = loadBebas('normal', {weights: ['400'], subsets: ['latin']}).fontFamily;
export const body = loadInter('normal', {weights: ['600'], subsets: ['latin']}).fontFamily;
