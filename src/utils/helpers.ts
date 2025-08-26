export const fetcher = async (url: string, options = {}): Promise<any> => {
  const res = await fetch(url, options);
  if (!res.ok) {
    const error = new Error('An error occurred while fetching the data.');
    throw error;
  }
  return res.json();
};

export const classNames = (...classes: string[]) => {
  return classes.filter(Boolean).join(' ');
};
