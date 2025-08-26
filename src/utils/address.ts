/* Address utilities */

export const validatePostalCode = (postalCode: string, country: string = 'US'): boolean => {
  const regexes: { [key: string]: RegExp } = {
    'US': /^\d{5}(-\d{4})?$/,
    // Additional country regex patterns can be added here
  };
  return regexes[country]?.test(postalCode) || false;
};

export const parseAddress = (address: string): Record<string, string> => {
  const addressParts = address.split(',');
  return {
    street: addressParts[0]?.trim() || '',
    city: addressParts[1]?.trim() || '',
    state: addressParts[2]?.trim() || '',
    country: addressParts[3]?.trim() || '',
  };
};