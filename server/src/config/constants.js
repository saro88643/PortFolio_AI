const API_PREFIX = '/api/v1';

const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
};

const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin',
};

const RESUME_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
};

const SECTION_TYPES = {
  HERO: 'hero',
  ABOUT: 'about',
  SKILLS: 'skills',
  PROJECTS: 'projects',
  EXPERIENCE: 'experience',
  EDUCATION: 'education',
  CERTIFICATIONS: 'certifications',
  ACHIEVEMENTS: 'achievements',
  CONTACT: 'contact',
};

module.exports = {
  API_PREFIX,
  HTTP_STATUS,
  USER_ROLES,
  RESUME_STATUS,
  SECTION_TYPES,
};
