// Limits value to the range from min to max. Throws a RangeError when min is greater than max.
export function clamp(value, min, max) {
  if (min > max) {
    throw new RangeError(`min (${min}) must not be greater than max (${max})`);
  }
  return Math.max(min, Math.min(value, max));
}
