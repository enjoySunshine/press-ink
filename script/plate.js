import chroma from '../index.js';

function plates(c) {
    return c.cmyk().map((x) => +x.toFixed(4)).join(',');
}
function show(name, fn) {
    try { console.log(name, fn()); }
    catch (e) { console.log(name, 'ERR', String(e.message).split('\n')[0]); }
}
show('plate', () => plates(chroma.cmyk(0.2, 0.1, 0.1, 0.2)));
show('css', () => plates(chroma('device-cmyk(20% 10% 10% 20%)')));
show('mix', () => plates(chroma.mix(
    chroma.cmyk(0.2, 0.1, 0.1, 0.2),
    chroma.cmyk(0, 0.4, 0, 0.2),
    0.5,
    'cmyk'
)));
show('rgb', () => chroma.mix('red', 'blue', 0.5, 'rgb').hex());
