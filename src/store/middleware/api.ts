import { create } from 'zustand';
import axios, { AxiosRequestConfig } from 'axios';
import useLogin from '../auth/useLogin';

export interface ApiCallPayload extends AxiosRequestConfig {
  formData?: boolean;
  isLogin?: boolean;
}

interface ApiStore {
  loading: boolean;
  error?: string | null;
  data?: any;
  callApi: (payload: ApiCallPayload) => Promise<any>;
}

export const useApiStore = create<ApiStore>(() => ({
  loading: false,
  error: null,
  data: undefined,
  callApi: async ({ url, method, data, formData = false, isLogin = false }) => {
    if (!url) {
      return;
    }

    try {
      const headers: Record<string, string> = {
        'Content-Type': formData ? 'multipart/form-data' : 'application/json',
      };

      const accessToken = useLogin?.getState()?.getUserInfo()?.accessToken;

      if (!isLogin && accessToken) {
        headers.Authorization = `Bearer ${accessToken}`;
      }

      const requestConfig: AxiosRequestConfig = {
        baseURL: 'https://dummyjson.com/',
        url,
        method,
        data,
        headers,
      };

      const response = await axios.request(requestConfig);

      if (response?.data) {
        return response?.data;
      }
    } catch (error: any) {
      if (error?.response?.status === 401) {
        useLogin?.getState()?.logout();
      }
      const message =
        error?.response &&
        (error?.response?.data || error?.response?.data?.message)
          ? error?.response?.data
          : error?.message || 'Network error';

      throw message;
    }
  },
}));
