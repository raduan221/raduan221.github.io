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
    throw new Error(error?.error?.message || 'Unable to send message.');
  }

  return response.json();
}
