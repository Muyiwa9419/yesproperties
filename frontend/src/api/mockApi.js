// Mock "API" layer. Every function returns a Promise and is shaped like a
// real REST call would be (params in, { data, pagination? } out), so that
// swapping this file for src/api/client.js + real endpoints later is a
// drop-in replacement rather than a rewrite of every page.

import { PROPERTIES, AGENTS, CATEGORIES, TESTIMONIALS, BLOG_POSTS, COMPANY } from '../data/mockData';

const delay = (ms = 350) => new Promise((res) => setTimeout(res, ms));

// In-memory mutable state for the demo (favorites, inquiries, users).
// Persisted to localStorage so a refresh doesn't lose demo state.
const loadState = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
};
const saveState = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
};

let favorites = loadState('yp_favorites', []);
let inquiries = loadState('yp_inquiries', []);
let inspections = loadState('yp_inspections', []);
let users = loadState('yp_users', [
  { id: 'usr-admin', name: 'Admin User', email: 'admin@yesproperties.com', password: 'Admin@123', role: 'ADMIN' },
  { id: 'usr-agent', name: 'Tunde Bakare', email: 'agent@yesproperties.com', password: 'Agent@123', role: 'AGENT', agentId: 'agt-02' },
  { id: 'usr-customer', name: 'Demo Client', email: 'client@yesproperties.com', password: 'Client@123', role: 'CUSTOMER' },
]);
let properties = loadState('yp_properties', PROPERTIES);

const persist = () => {
  saveState('yp_favorites', favorites);
  saveState('yp_inquiries', inquiries);
  saveState('yp_inspections', inspections);
  saveState('yp_users', users);
  saveState('yp_properties', properties);
};

// ── PROPERTIES ────────────────────────────────────────────────────────────────
export const propertyApi = {
  async list(params = {}) {
    await delay();
    let results = [...properties];

    if (params.search) {
      const q = params.search.toLowerCase();
      results = results.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.location.area.toLowerCase().includes(q) ||
        p.location.city.toLowerCase().includes(q)
      );
    }
    if (params.category) results = results.filter(p => p.category === params.category);
    if (params.status) results = results.filter(p => p.status === params.status);
    if (params.city) results = results.filter(p => p.location.city === params.city);
    if (params.minPrice) results = results.filter(p => p.price >= Number(params.minPrice));
    if (params.maxPrice) results = results.filter(p => p.price <= Number(params.maxPrice));
    if (params.beds) results = results.filter(p => p.beds >= Number(params.beds));
    if (params.baths) results = results.filter(p => p.baths >= Number(params.baths));
    if (params.minSize) results = results.filter(p => p.sizeSqm >= Number(params.minSize));

    switch (params.sort) {
      case 'price_asc': results.sort((a, b) => a.price - b.price); break;
      case 'price_desc': results.sort((a, b) => b.price - a.price); break;
      case 'size_desc': results.sort((a, b) => b.sizeSqm - a.sizeSqm); break;
      case 'newest': results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); break;
      case 'popular': results.sort((a, b) => b.views - a.views); break;
      default: break;
    }

    const page = params.page || 1;
    const limit = params.limit || 9;
    const total = results.length;
    const start = (page - 1) * limit;
    const paged = results.slice(start, start + limit);

    return {
      data: paged,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1, hasNext: start + limit < total, hasPrev: page > 1 },
    };
  },

  async get(slug) {
    await delay();
    const property = properties.find(p => p.slug === slug);
    if (!property) throw new Error('Property not found');
    const agent = AGENTS.find(a => a.id === property.agentId);
    return { data: { ...property, agent } };
  },

  async featured(limit = 6) {
    await delay();
    return { data: properties.filter(p => p.featured).slice(0, limit) };
  },

  async related(property, limit = 3) {
    await delay(200);
    return {
      data: properties
        .filter(p => p.id !== property.id && p.category === property.category)
        .slice(0, limit),
    };
  },

  async create(payload) {
    await delay();
    const newProp = {
      id: `prop-${Date.now()}`,
      slug: payload.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      views: 0, createdAt: new Date().toISOString().slice(0, 10),
      images: payload.images?.length ? payload.images : ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop'],
      ...payload,
    };
    properties = [newProp, ...properties];
    persist();
    return { data: newProp };
  },

  async update(id, payload) {
    await delay();
    properties = properties.map(p => p.id === id ? { ...p, ...payload } : p);
    persist();
    return { data: properties.find(p => p.id === id) };
  },

  async remove(id) {
    await delay();
    properties = properties.filter(p => p.id !== id);
    persist();
    return { data: { success: true } };
  },

  async byAgent(agentId, params = {}) {
    await delay();
    const results = properties.filter(p => p.agentId === agentId);
    return { data: results, pagination: { total: results.length } };
  },
};

// ── CATEGORIES ────────────────────────────────────────────────────────────────
export const categoryApi = {
  async list() { await delay(150); return { data: CATEGORIES }; },
};

// ── AGENTS ────────────────────────────────────────────────────────────────────
export const agentApi = {
  async list() { await delay(); return { data: AGENTS }; },
  async get(id) { await delay(); return { data: AGENTS.find(a => a.id === id) }; },
};

// ── FAVORITES ─────────────────────────────────────────────────────────────────
export const favoritesApi = {
  async list(userId) {
    await delay(200);
    const ids = favorites.filter(f => f.userId === userId).map(f => f.propertyId);
    return { data: properties.filter(p => ids.includes(p.id)) };
  },
  async toggle(userId, propertyId) {
    await delay(150);
    const exists = favorites.find(f => f.userId === userId && f.propertyId === propertyId);
    if (exists) {
      favorites = favorites.filter(f => !(f.userId === userId && f.propertyId === propertyId));
    } else {
      favorites = [...favorites, { userId, propertyId, addedAt: new Date().toISOString() }];
    }
    persist();
    return { data: { isFavorite: !exists } };
  },
  async isFavorite(userId, propertyId) {
    return !!favorites.find(f => f.userId === userId && f.propertyId === propertyId);
  },
};

// ── INQUIRIES ─────────────────────────────────────────────────────────────────
export const inquiryApi = {
  async create(payload) {
    await delay();
    const inquiry = {
      id: `inq-${Date.now()}`, status: 'NEW', createdAt: new Date().toISOString(),
      ...payload,
    };
    inquiries = [inquiry, ...inquiries];
    persist();
    return { data: inquiry };
  },
  async list(params = {}) {
    await delay();
    let results = [...inquiries];
    if (params.userId) results = results.filter(i => i.userId === params.userId);
    if (params.agentId) results = results.filter(i => i.agentId === params.agentId);
    if (params.status) results = results.filter(i => i.status === params.status);
    return { data: results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) };
  },
  async updateStatus(id, status) {
    await delay();
    inquiries = inquiries.map(i => i.id === id ? { ...i, status } : i);
    persist();
    return { data: inquiries.find(i => i.id === id) };
  },
};

// ── INSPECTIONS ───────────────────────────────────────────────────────────────
export const inspectionApi = {
  async schedule(payload) {
    await delay();
    const inspection = {
      id: `insp-${Date.now()}`, status: 'PENDING', createdAt: new Date().toISOString(),
      ...payload,
    };
    inspections = [inspection, ...inspections];
    persist();
    return { data: inspection };
  },
  async list(params = {}) {
    await delay();
    let results = [...inspections];
    if (params.userId) results = results.filter(i => i.userId === params.userId);
    if (params.agentId) results = results.filter(i => i.agentId === params.agentId);
    return { data: results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) };
  },
  async updateStatus(id, status) {
    await delay();
    inspections = inspections.map(i => i.id === id ? { ...i, status } : i);
    persist();
    return { data: inspections.find(i => i.id === id) };
  },
};

// ── AUTH ──────────────────────────────────────────────────────────────────────
export const authApi = {
  async login({ email, password }) {
    await delay();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) throw new Error('Invalid email or password');
    const { password: _pw, ...safeUser } = user;
    return { data: { user: safeUser, token: `mock-token-${user.id}` } };
  },
  async register({ name, email, password }) {
    await delay();
    if (users.find(u => u.email === email)) throw new Error('An account with this email already exists');
    const user = { id: `usr-${Date.now()}`, name, email, password, role: 'CUSTOMER' };
    users = [...users, user];
    persist();
    const { password: _pw, ...safeUser } = user;
    return { data: { user: safeUser, token: `mock-token-${user.id}` } };
  },
};

// ── BLOG ──────────────────────────────────────────────────────────────────────
export const blogApi = {
  async list(params = {}) {
    await delay();
    let results = [...BLOG_POSTS];
    if (params.category) results = results.filter(p => p.category === params.category);
    return { data: results };
  },
  async get(slug) {
    await delay();
    return { data: BLOG_POSTS.find(p => p.slug === slug) };
  },
};

// ── MISC (testimonials, company info) ────────────────────────────────────────
export const miscApi = {
  async testimonials() { await delay(150); return { data: TESTIMONIALS }; },
  async company() { await delay(100); return { data: COMPANY }; },
};

// ── ANALYTICS (derived from in-memory data, for admin dashboard) ────────────
export const analyticsApi = {
  async dashboard() {
    await delay(300);
    const totalViews = properties.reduce((s, p) => s + p.views, 0);
    const byCategory = CATEGORIES.map(c => ({
      category: c.name,
      count: properties.filter(p => p.category === c.slug).length,
    }));
    const byStatus = [
      { status: 'For Sale', count: properties.filter(p => p.status === 'for-sale').length },
      { status: 'For Rent', count: properties.filter(p => p.status === 'for-rent').length },
    ];
    const topViewed = [...properties].sort((a, b) => b.views - a.views).slice(0, 5);
    const inquiryTrend = [
      { month: 'Jan', count: 18 }, { month: 'Feb', count: 24 }, { month: 'Mar', count: 31 },
      { month: 'Apr', count: 28 }, { month: 'May', count: 42 }, { month: 'Jun', count: inquiries.length + 35 },
    ];

    return {
      data: {
        totalProperties: properties.length,
        totalViews,
        totalInquiries: inquiries.length,
        totalUsers: users.length,
        totalInspections: inspections.length,
        byCategory, byStatus, topViewed, inquiryTrend,
      },
    };
  },
};
