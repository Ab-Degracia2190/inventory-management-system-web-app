import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_APP_API_USER_URL;

export interface Module {
  id: string;
  name: string;
  icon?: string;
  path: string;
  children?: Module[];
}

export interface ModulesResponse {
  success: boolean;
  data: {
    modules: Module[];
  };
}

export const modulesService = {
  async getModules(): Promise<ModulesResponse> {
    try {
      const response = await axios.get<ModulesResponse>(`${API_BASE_URL}/modules`);
      return response.data;
    } catch (error) {
      console.error('Error fetching modules:', error);
      throw error;
    }
  }
};