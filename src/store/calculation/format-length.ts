/*
 * A number in binary arithmetic is accurate to 15 significant digits.
 * The digits after those can contain a binary arithmetic error.
 */
const accurateDigits = 15;

/*
 * Moves the decimal point of a number.
 * A positive count moves the point to the right.
 * The function changes the exponent in the text of the number. Thus it does
 * no multiplication, and it adds no binary arithmetic error.
 */
const moveDecimalPoint = (value: number, count: number): number => {
  const [digits = "0", exponent = "0"] = String(value).split("e");

  return Number(`${digits}e${Number(exponent) + count}`);
};

/*
 * Gives the text of a typed length. The text has all the typed digits.
 */
const formatTypedLength = (length: number): string => String(length);

/*
 * Gives the text of a calculated length, rounded to the given decimal places.
 * The text has no zeros at the end and no binary arithmetic error.
 * Example: 50.599999999999994 with 2 decimal places gives "50.6".
 */
const formatLength = (length: number, decimalPlaces: number): string => {
  const accurateLength = Number(length.toPrecision(accurateDigits));
  const wholeNumber = Math.round(
    moveDecimalPoint(accurateLength, decimalPlaces),
  );

  return String(moveDecimalPoint(wholeNumber, -decimalPlaces));
};

export { formatLength, formatTypedLength };
