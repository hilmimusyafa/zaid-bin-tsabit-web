import { handle } from '@hono/netlify';
import { createApp } from '../../server/app';

// Netlify Functions v2 (Node runtime) — menjalankan seluruh API /api/*
// dalam deploy yang sama dengan frontend. Path dideklarasikan lewat
// `config.path`, sehingga tidak perlu redirect di netlify.toml.

const app = createApp();

export default handle(app);

export const config = {
    path: '/api/*',
};
