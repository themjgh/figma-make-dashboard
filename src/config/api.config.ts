export const API_CONFIG = {
  baseURL: 'https://api.capirow.com/v1',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  endpoints: {
    auth: {
      login: '/auth/login',
      signUp: '/auth/signup',
      googleLogin: '/auth/google',
      logout: '/auth/logout',
      me: '/auth/me',
    },
    traders: {
      list: '/traders',
      details: (id: string) => `/traders/${id}`,
      copy: '/traders/copy',
    },
    faqs: {
      list: '/faqs',
    },
    user: {
      profile: '/user/profile',
      settings: '/user/settings',
    },
    questionnaire: {
      submit: '/questionnaire/submit',
    },
  },
} as const;

export const QUERY_KEYS = {
  traders: {
    all: ['traders'] as const,
    list: (params?: any) => ['traders', 'list', params] as const,
    detail: (id: string) => ['traders', 'detail', id] as const,
  },
  faqs: {
    all: ['faqs'] as const,
    list: (category?: string) => ['faqs', 'list', category] as const,
  },
  user: {
    profile: ['user', 'profile'] as const,
  },
} as const;

export const STALE_TIME = {
  default: 5 * 60 * 1000, // 5 minutes
  traders: 2 * 60 * 1000, // 2 minutes
  faqs: 30 * 60 * 1000, // 30 minutes
} as const;
