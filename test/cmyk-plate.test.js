import { describe, it, expect } from 'vitest';
import chroma from 'chroma-js';

const round4 = (c) => c.cmyk().map((x) => +x.toFixed(4));

describe('CMYK plate values', () => {
    it('keeps the four numbers written into the cmyk plate', () => {
        expect(round4(chroma.cmyk(0.2, 0.1, 0.1, 0.2))).toEqual([0.2, 0.1, 0.1, 0.2]);
    });

    it('reads the same four numbers from the device-cmyk stylesheet entry', () => {
        expect(round4(chroma('device-cmyk(20% 10% 10% 20%)'))).toEqual([0.2, 0.1, 0.1, 0.2]);
    });

    it('does not drift the already-aligned red (0,1,1,0) plate', () => {
        expect(round4(chroma.cmyk(0, 1, 1, 0))).toEqual([0, 1, 1, 0]);
    });

    it('does not drift the already-aligned black (0,0,0,1) plate', () => {
        expect(round4(chroma.cmyk(0, 0, 0, 1))).toEqual([0, 0, 0, 1]);
    });

    it('still derives cmyk from rgb for colors not built on a plate', () => {
        expect(round4(chroma('#ff0000'))).toEqual([0, 1, 1, 0]);
        expect(round4(chroma('#000000'))).toEqual([0, 0, 0, 1]);
    });
});

describe('CMYK interpolation', () => {
    const a = chroma.cmyk(0.2, 0.1, 0.1, 0.2);
    const b = chroma.cmyk(0, 0.4, 0, 0.2);

    it('mixes each of the four channels directly at the midpoint', () => {
        // c: 0.2 -> 0 = 0.1, m: 0.1 -> 0.4 = 0.25,
        // y: 0.1 -> 0 = 0.05, k: 0.2 -> 0.2 = 0.2
        expect(round4(chroma.mix(a, b, 0.5, 'cmyk'))).toEqual([0.1, 0.25, 0.05, 0.2]);
    });

    it('returns the first plate at f=0 and the second at f=1', () => {
        expect(round4(chroma.mix(a, b, 0, 'cmyk'))).toEqual([0.2, 0.1, 0.1, 0.2]);
        expect(round4(chroma.mix(a, b, 1, 'cmyk'))).toEqual([0, 0.4, 0, 0.2]);
    });

    it('keeps alpha while interpolating on the plate channels', () => {
        const a0 = chroma(0.2, 0.1, 0.1, 0.2, 0.25, 'cmyk');
        const b0 = chroma(0, 0.4, 0, 0.2, 0.75, 'cmyk');
        const mid = chroma.mix(a0, b0, 0.5, 'cmyk');
        expect(mid.alpha()).toBeCloseTo(0.5);
        expect(round4(mid)).toEqual([0.1, 0.25, 0.05, 0.2]);
    });
});

describe('RGB interpolation is unaffected', () => {
    it('still mixes red and blue to purple on the rgb channels', () => {
        expect(chroma.mix('red', 'blue', 0.5, 'rgb').hex()).toBe('#800080');
    });
});
