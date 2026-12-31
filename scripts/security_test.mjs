import assert from 'node:assert/strict';
import {
  sanitizeHref,
  sanitizeMediaUrl,
  sanitizeVideoEmbedUrl,
  sanitizePortfolioState,
  stripDangerousKeys,
  validateImageUpload
} from '../src/utils/security.ts';

// 1. sanitizeHref
assert.equal(sanitizeHref('javascript:alert(1)'), undefined);
assert.equal(sanitizeHref('JAVASCRIPT:alert(1)'), undefined);
assert.equal(sanitizeHref('vbscript:msgbox(1)'), undefined);
assert.equal(sanitizeHref('data:text/html,<script>alert(1)</script>'), undefined);
assert.equal(sanitizeHref('//evil.example/phish'), undefined);
assert.equal(sanitizeHref('https://github.com/izzulfata052-ui'), 'https://github.com/izzulfata052-ui');
assert.equal(sanitizeHref('mailto:izzulfata052@gmail.com'), 'mailto:izzulfata052@gmail.com');
assert.equal(sanitizeHref('tel:+6288233790806'), 'tel:+6288233790806');
assert.equal(sanitizeHref('#section-01'), '#section-01');
assert.equal(sanitizeHref('/assets/boards/b01a-hero.webp'), '/assets/boards/b01a-hero.webp');

// 2. sanitizeMediaUrl
assert.equal(sanitizeMediaUrl('data:image/svg+xml;base64,PHN2Zz4='), undefined);
assert.equal(sanitizeMediaUrl('javascript:alert(1)'), undefined);
assert.equal(sanitizeMediaUrl('//evil.example/x.png'), undefined);
assert.equal(sanitizeMediaUrl('/assets/art/layers/hero-layer-0.webp'), '/assets/art/layers/hero-layer-0.webp');
assert.equal(sanitizeMediaUrl('data:image/webp;base64,UklGRh4AAABXRUJQ'), 'data:image/webp;base64,UklGRh4AAABXRUJQ');
assert.equal(sanitizeMediaUrl('https://example.com/photo.jpg'), 'https://example.com/photo.jpg');

// 3. sanitizeVideoEmbedUrl
assert.equal(sanitizeVideoEmbedUrl('javascript:alert(1)'), undefined);
assert.equal(sanitizeVideoEmbedUrl('https://evil.example/embed/abc'), undefined);
assert.equal(sanitizeVideoEmbedUrl('http://www.youtube.com/embed/abc'), undefined);
assert.equal(sanitizeVideoEmbedUrl('https://www.youtube.com/watch?v=abc'), undefined);
assert.equal(
  sanitizeVideoEmbedUrl('https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ'),
  'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ'
);
assert.equal(
  sanitizeVideoEmbedUrl('https://player.vimeo.com/video/123456'),
  'https://player.vimeo.com/video/123456'
);
assert.equal(
  sanitizeVideoEmbedUrl('https://drive.google.com/file/d/1xv2WzEymSEC2mEm5VZWgSa7cIjJtPuJ1/preview'),
  'https://drive.google.com/file/d/1xv2WzEymSEC2mEm5VZWgSa7cIjJtPuJ1/preview'
);
assert.equal(
  sanitizeVideoEmbedUrl('https://drive.google.com/file/d/1xv2WzEymSEC2mEm5VZWgSa7cIjJtPuJ1/view'),
  undefined
);
assert.equal(
  sanitizeVideoEmbedUrl('http://drive.google.com/file/d/1xv2WzEymSEC2mEm5VZWgSa7cIjJtPuJ1/preview'),
  undefined
);

// 4. stripDangerousKeys
const polluted = JSON.parse('{"safe":1,"__proto__":{"polluted":true},"nested":{"constructor":"bad","ok":"yes"}}');
const cleaned = stripDangerousKeys(polluted);
assert.equal(cleaned.safe, 1);
assert.equal(cleaned.nested.ok, 'yes');
assert.equal(Object.prototype.hasOwnProperty.call(cleaned, '__proto__'), false);
assert.equal(Object.prototype.hasOwnProperty.call(cleaned.nested, 'constructor'), false);
assert.equal(({}).polluted, undefined);

// 5. validateImageUpload
assert.throws(() => validateImageUpload({ name: 'xss.svg', type: 'image/svg+xml', size: 1200 }));
assert.throws(() => validateImageUpload({ name: 'fake.jpg', type: 'image/svg+xml', size: 1200 }));
assert.throws(() => validateImageUpload({ name: 'huge.png', type: 'image/png', size: 20 * 1024 * 1024 }));
assert.throws(() => validateImageUpload({ name: 'empty.webp', type: 'image/webp', size: 0 }));
assert.doesNotThrow(() => validateImageUpload({ name: 'ok.webp', type: 'image/webp', size: 51200 }));

// 6. sanitizePortfolioState
const fallback = {
  version: 6,
  profile: {
    displayName: 'Izzul Fata',
    roleLine: 'Dev',
    location: 'Yogyakarta',
    year: '2026',
    birthLine: '2026',
    showTemplateBadges: true,
    bio: [],
    contacts: [],
    toolkit: [],
    capabilities: [],
    education: [],
    career: [],
    collaborators: []
  },
  sections: [{ code: '01', headingLine1: 'A', headingLine2: 'B', pillItems: [], pillPosition: 'under-left', accent: 'cyan', lcdSide: 'right' }],
  projects: []
};
const sanitized = sanitizePortfolioState(
  {
    profile: {
      ...fallback.profile,
      avatarUrl: 'data:image/svg+xml;base64,PHN2Zz4=',
      contacts: [{ id: 'email', label: 'Email', value: 'bad', href: 'javascript:alert(1)', external: true }],
      collaborators: [{ id: 'c1', name: 'X', category: 'Y', logoUrl: 'javascript:x', isTemplateSlot: false }]
    },
    projects: [
      {
        id: 'p1',
        code: '01A',
        section: '01',
        layout: 'showreel-broadcast',
        title: 'Test',
        subtitle: 'Sub',
        clientLabel: 'C',
        role: 'R',
        summary: 'S',
        contributionHeading: 'H',
        contributionText: 'T',
        paletteHexes: [],
        videoEmbedUrl: 'https://evil.example/embed/1',
        deliverableUrl: 'javascript:alert(1)',
        repoUrl: 'https://github.com/izzulfata052-ui',
        coverImageUrl: 'data:image/svg+xml;base64,PHN2Zz4=',
        slotImages: {
          bad: 'javascript:evil',
          good: '/assets/art/layers/hero-layer-0.webp'
        },
        galleryImages: [
          { id: 'g1', url: 'data:image/svg+xml;base64,PHN2Zz4=', caption: 'XSS' },
          { id: 'g2', url: '/assets/boards/b01a-hero.webp', caption: 'Hero' }
        ],
        isTemplateSlot: false,
        createdAt: '2026-12-28'
      }
    ]
  },
  fallback
);

assert.equal(sanitized.profile.avatarUrl, undefined);
assert.equal(sanitized.profile.contacts[0].href, '#');
assert.equal(sanitized.profile.collaborators[0].logoUrl, undefined);
assert.equal(sanitized.projects[0].videoEmbedUrl, undefined);
assert.equal(sanitized.projects[0].deliverableUrl, undefined);
assert.equal(sanitized.projects[0].repoUrl, 'https://github.com/izzulfata052-ui');
assert.equal(sanitized.projects[0].coverImageUrl, undefined);
assert.deepEqual(sanitized.projects[0].slotImages, { good: '/assets/art/layers/hero-layer-0.webp' });
assert.deepEqual(sanitized.projects[0].galleryImages, [
  { id: 'g2', url: '/assets/boards/b01a-hero.webp', caption: 'Hero' }
]);

console.log('SECURITY UNIT TESTS: PASS (6/6 groups)');
