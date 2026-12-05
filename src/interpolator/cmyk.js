import Color from '../Color.js';
import index from './index.js';

// interpolate on the four plate channels (c, m, y, k) directly;
// each channel keeps its own number instead of going through RGB
const cmyk = (col1, col2, f) => {
    const xyz0 = col1.cmyk();
    const xyz1 = col2.cmyk();
    return new Color(
        xyz0[0] + f * (xyz1[0] - xyz0[0]),
        xyz0[1] + f * (xyz1[1] - xyz0[1]),
        xyz0[2] + f * (xyz1[2] - xyz0[2]),
        xyz0[3] + f * (xyz1[3] - xyz0[3]),
        'cmyk'
    );
};

// register interpolator
index.cmyk = cmyk;

export default cmyk;
