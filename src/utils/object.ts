/* Object utilities */

export const deepClone = (obj: any): any => {
  return JSON.parse(JSON.stringify(obj));
};

export const mergeObjects = (target: any, ...sources: any[]): any => {
  sources.forEach(source => {
    for (const key in source) {
      if (source.hasOwnProperty(key)) {
        if (typeof source[key] === 'object' && source[key] !== null) {
          target[key] = mergeObjects(target[key] || {}, source[key]);
        } else {
          target[key] = source[key];
        }
      }
    }
  });
  return target;
};

export const isEmptyObject = (obj: any): boolean => {
  return Object.keys(obj).length === 0 && obj.constructor === Object;
};