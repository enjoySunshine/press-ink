import chroma from '../../chroma.js';
import Color from '../../Color.js';
import input from '../input.js';
import { unpack, type } from '../../utils/index.js';
import cmyk2rgb from './cmyk2rgb.js';
import rgb2cmyk from './rgb2cmyk.js';

Color.prototype.cmyk = function () {
    // colors created directly on the CMYK plate keep the four numbers
    // that were written into the plate, instead of reconstructing them
    // from the screen (RGB) representation
    if (this._rgb._cmyk) {
        return this._rgb._cmyk.slice(0, 4);
    }
    return rgb2cmyk(this._rgb);
};

const cmyk = (...args) => new Color(...args, 'cmyk');
Object.assign(chroma, { cmyk });

input.format.cmyk = (...args) => {
    const cmyka = unpack(args, 'cmyk');
    const rgb = cmyk2rgb(cmyka);
    // keep the original plate values (c, m, y, k) alongside the RGB value
    rgb._cmyk = cmyka.slice(0, 4);
    return rgb;
};

input.autodetect.push({
    p: 2,
    test: (...args) => {
        args = unpack(args, 'cmyk');
        if (type(args) === 'array' && args.length === 4) {
            return 'cmyk';
        }
    }
});

export { cmyk };
