import type { CategoriesResponse } from '../types/category';
import type { PortfolioInput, PortfolioResponse, PortfolioItem, PortfolioUpdateInput } from '../types/portfolio';
import { getAdminToken } from './auth';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

function adminHeaders(): HeadersInit {
  const token = getAdminToken();
  if (!token) throw new Error('Not authenticated');
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export async function loginAdmin(email: string, password: string) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || 'Login failed');
  return body as { token: string; email: string };
}

export async function verifyAdminToken(token: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/auth/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ token }),
  });
  if (!res.ok) return false;
  const body = await res.json();
  return body.valid === true;
}

export async function fetchCategories(): Promise<CategoriesResponse> {
  const res = await fetch(`${API_BASE}/categories`);
  if (!res.ok) throw new Error('Failed to load categories');
  return res.json();
}

export async function fetchPortfolio(category?: string): Promise<PortfolioResponse> {
  const params = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
  const res = await fetch(`${API_BASE}/portfolio${params}`);
  if (!res.ok) throw new Error('Failed to load portfolio');
  return res.json();
}

export async function fetchAllProjectsAdmin(): Promise<PortfolioResponse> {
  const res = await fetch(`${API_BASE}/portfolio/manage`, { headers: adminHeaders() });
  if (!res.ok) throw new Error('Failed to load projects');
  return res.json();
}

export async function fetchProjectById(id: string): Promise<PortfolioItem> {
  const res = await fetch(`${API_BASE}/portfolio/manage/${id}`, { headers: adminHeaders() });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || 'Failed to load project');
  return body;
}

export async function uploadPortfolioImage(file: File): Promise<string> {
  const token = getAdminToken();
  if (!token) throw new Error('Not authenticated');

  const formData = new FormData();
  formData.append('image', file);

  const res = await fetch(`${API_BASE}/upload/image`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || 'Failed to upload image');
  return body.url as string;
}

export async function createPortfolioItem(data: PortfolioInput) {
  const res = await fetch(`${API_BASE}/portfolio`, {
    method: 'POST',
    headers: adminHeaders(),
    body: JSON.stringify(data),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || 'Failed to create portfolio item');
  return body;
}

export async function updatePortfolioItem(id: string, data: PortfolioUpdateInput) {
  const res = await fetch(`${API_BASE}/portfolio/${id}`, {
    method: 'PUT',
    headers: adminHeaders(),
    body: JSON.stringify(data),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || 'Failed to update project');
  return body;
}

export async function deletePortfolioItem(id: string) {
  const res = await fetch(`${API_BASE}/portfolio/${id}`, {
    method: 'DELETE',
    headers: adminHeaders(),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || 'Failed to delete portfolio item');
  }
}

export async function createCategory(name: string) {
  const res = await fetch(`${API_BASE}/categories`, {
    method: 'POST',
    headers: adminHeaders(),
    body: JSON.stringify({ name }),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || 'Failed to create category');
  return body;
}

export async function updateCategory(
  id: string,
  data: { name?: string; is_active?: boolean }
) {
  const res = await fetch(`${API_BASE}/categories/${id}`, {
    method: 'PUT',
    headers: adminHeaders(),
    body: JSON.stringify(data),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || 'Failed to update category');
  return body;
}

export async function deleteCategory(id: string) {
  const res = await fetch(`${API_BASE}/categories/${id}`, {
    method: 'DELETE',
    headers: adminHeaders(),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || 'Failed to delete category');
  }
}
