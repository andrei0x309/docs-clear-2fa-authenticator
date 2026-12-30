// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeNext from 'starlight-theme-next';
import starlightPageActions from 'starlight-page-actions'


import svelte from '@astrojs/svelte';


// https://astro.build/config
export default defineConfig({
    site: 'https://clear-2fa-authenticator.flashsoft.eu',
    integrations: [starlight({
        title: 'Clear 2FA Authenticator',
        head: [
            {
                tag: 'meta',
                attrs: {
                    property: 'og:image',
                    content: 'https://clear-2fa-authenticator.flashsoft.eu/open-graph/open-graph-banner.webp',
                },
            },
            {
                tag: 'meta',
                attrs: {
                    property: 'og:image:secure_url',
                    content: 'https://clear-2fa-authenticator.flashsoft.eu/open-graph/open-graph-banner.webp',
                },
            },
            {
                tag: 'meta',
                attrs: {
                    property: 'og:image:type',
                    content: 'image/webp',
                },
            },
            {
                tag: 'meta',
                attrs: {
                    property: 'og:image:width',
                    content: '1280',
                },
            },
            {
                tag: 'meta',
                attrs: {
                    property: 'og:image:height',
                    content: '640',
                },
            },
            {
                tag: 'meta',
                attrs: {
                    property: 'og:image:alt',
                    content: 'Clear 2FA Authenticator',
                },
            },
            {
                tag: 'meta',
                attrs: {
                    name: 'twitter:image',
                    content: 'https://clear-2fa-authenticator.flashsoft.eu/open-graph/open-graph-banner.webp',
                },
            },
            {
                tag: 'meta',
                attrs: {
                    name: 'twitter:image:alt',
                    content: 'Clear 2FA Authenticator',
                },
            },
        ],
        logo: {
        src: './src/assets/logo-head.svg',
        },
        editLink: {
        baseUrl: 'https://github.com/andrei0x309/docs-clear-2fa-authenticator/edit/main/docs/',
       },
        plugins: [starlightThemeNext(), starlightPageActions({
            share: true
        })],
        social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/andrei0x309/clear-2fa-authenticator' }],
        sidebar: [
            {
                label: 'Getting Started',
                items: [{ autogenerate: { directory: 'docs' } }]
            },
            {
                label: 'Support',
                items: [
                    { label: 'Changelog', slug: 'changelog' },
                    { label: 'Related projects', slug: 'related-projects' },
                ],
            },
        ],
		}), svelte()],
});