export const API_ROUTES = {
  HEALTH: '/health',
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },
  PROFILE: {
    ME: '/profiles/me',
  },
  RESUME: {
    UPLOAD: '/resumes/upload',
    LIST: '/resumes',
    DELETE: (id) => `/resumes/${id}`,
  },
  PORTFOLIO: {
    LIST: '/portfolios',
    CREATE: '/portfolios',
    GET_BY_ID: (id) => `/portfolios/${id}`,
    UPDATE: (id) => `/portfolios/${id}`,
    AUTOSAVE: (id) => `/portfolios/${id}/autosave`,
    DELETE: (id) => `/portfolios/${id}`,
    PUBLISH: (id) => `/portfolios/${id}/publish`,
  },
  AI: {
    GENERATE_TEXT: '/ai/generate-text',
    REVIEW: (portfolioId) => `/reviewer/evaluate/${portfolioId}`,
    JOB_MATCH: '/job-matching/analyze',
  },
  GITHUB: {
    OAUTH_URL: '/github/oauth-url',
    CALLBACK: '/github/callback',
    REPOSITORIES: '/github/repositories',
  },
  PUBLIC: {
    PORTFOLIO: (slug) => `/public/portfolio/${slug}`,
  },
  ANALYTICS: {
    EVENT: '/analytics/event',
    METRICS: (portfolioId) => `/analytics/${portfolioId}`,
  },
};
