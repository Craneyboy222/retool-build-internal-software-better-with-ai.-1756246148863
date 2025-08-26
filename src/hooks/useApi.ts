import { useState, useEffect } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

export const useApi = <T>(url: string, options?: AxiosRequestConfig): [T | null, boolean, any] => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios(url, options);
        setData(response.data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url, options]);

  return [data, loading, error];
};