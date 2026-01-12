import { divide } from '../src/calculator.js';

describe('divide', () => {
    it('divides two positive numbers', () => {
        expect(divide(10, 2)).toBe(5);
    });

    it('throws error when first argument is not a number', () => {
        expect(() => divide('10', 2)).toThrow(TypeError);
    });

    it('throws error when second argument is not a number', () => {
        expect(() => divide(10, '2')).toThrow(TypeError);
    });

    it('throws error when arguments are NaN', () => {
        expect(() => divide(NaN, 2)).toThrow(TypeError);
    });

    it('throws error when dividing by zero', () => {
        expect(() => divide(10, 0)).toThrow(RangeError);
    });
});