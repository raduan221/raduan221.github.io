import type { BlogPost, Experience, Project, Skill, StrapiListResponse } from '@/lib/types';

const STRAPI_URL = process.env.STRAPI_API_URL || 'http://127.0.0.1:1337';
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

const headers: HeadersInit = {
  'Content-Type': 'application/json',
  ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
};

async function fetchFromStrapi<T>(path: string): Promise<T> {
  try {
    const response = await fetch(`${STRAPI_URL}/api${path}`, {
      headers,
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch ${path}: ${response.statusText}`);
    }

    return response.json() as Promise<T>;
  } catch (error) {
    console.error(`Strapi fetch fallback for ${path}`, error);
    return { data: [] } as T;
  }
}

export async function getProjects() {
  const response = await fetchFromStrapi<StrapiListResponse<Project>>(
    '/projects?populate=image&sort=createdAt:desc',
  );
  return response.data;
}

export async function getBlogPosts() {
  const response = await fetchFromStrapi<StrapiListResponse<BlogPost>>(
    '/blogs?sort=publishedDate:desc',
  );
  return response.data;
}

export async function getSkills() {
  const response = await fetchFromStrapi<StrapiListResponse<Skill>>('/skills?sort=percentage:desc');
  return response.data;
}

export async function getExperience() {
  const response = await fetchFromStrapi<StrapiListResponse<Experience>>(
    '/experiences?sort=startDate:desc',
  );
  return response.data;
}

export async function submitContactMessage(payload: {
  name: string;
  email: string;
  message: string;
}) {
  const response = await fetch(`${STRAPI_URL}/api/contact/submit`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    const message = resolveContactErrorMessage(error);
    throw new Error(message);
  }

  return response.json();
}

function resolveContactErrorMessage(error: unknown) {
  if (typeof error !== 'object' || error === null) {
    return 'Unable to send message.';
  }

  const parsed = error as {
    error?: { message?: unknown };
    message?: unknown;
    data?: { message?: unknown };
  };

  if (typeof parsed.error?.message === 'string' && parsed.error.message) {
    return parsed.error.message;
  }

  if (typeof parsed.message === 'string' && parsed.message) {
    return parsed.message;
  }

  if (typeof parsed.data?.message === 'string' && parsed.data.message) {
    return parsed.data.message;
  }

  return 'Unable to send message.';
}
