// 3. Data checks on js/courses.js
const { test, expect } = require('@playwright/test');
const fs = require('fs'), path = require('path'), vm = require('vm');
const { ROOT } = require('./helpers');

const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/courses.js'), 'utf8'), ctx);
const COURSES = ctx.window.COURSES, CATS = ctx.window.COURSE_CATEGORIES;

// Fees requested in the brief
const EXPECTED = {
  'programming-coding-fundamentals': 3000, 'python-programming': 3500, 'full-stack-web-development': 9500,
  'web-design-ui-ux': 4500, 'responsive-web-design-html-css-js': 3800, 'software-applications-development': 8000,
  'social-media-application-development': 7500, 'social-media-management-digital-marketing-tech': 4000,
  'microcontroller-programming-arduino-esp32': 6500, 'embedded-systems-professional-diploma': 11000,
  'computer-systems-networking': 5000, 'computer-systems-communication-advanced': 7000, 'equipment-software-design': 8500,
  'cyber-security-foundations': 5500, 'cyber-security-architecture-professional': 12000, 'ethical-hacking-network-security': 9000,
};

test('16 courses, unique ids, URL-safe slugs', () => {
  expect(COURSES.length).toBeGreaterThanOrEqual(14); expect(COURSES.length).toBeLessThanOrEqual(16);
  const ids = COURSES.map(c => c.id);
  expect(new Set(ids).size).toBe(ids.length);
  ids.forEach(i => expect(i).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
});
test('every fee is a number between 3,000 and 12,000 AED and matches the brief', () => {
  COURSES.forEach(c => { expect(typeof c.fee).toBe('number'); expect(c.fee).toBeGreaterThanOrEqual(3000); expect(c.fee).toBeLessThanOrEqual(12000); });
  Object.entries(EXPECTED).forEach(([id, fee]) => expect(COURSES.find(c => c.id === id)?.fee, id).toBe(fee));
});
test('every course has all required fields', () => {
  const MODES = ['Classroom', 'Online', 'Hybrid'], LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
  COURSES.forEach(c => {
    for (const k of ['id', 'title', 'category', 'durationLabel', 'level', 'mode', 'short', 'long', 'certificate']) expect(typeof c[k] === 'string' && c[k].length >= 3, `${c.id}.${k}`).toBeTruthy();
    expect(c.weeks).toBeGreaterThan(0); expect(c.hours).toBeGreaterThan(0);
    expect(c.durationLabel).toContain(String(c.weeks)); expect(c.durationLabel).toContain(String(c.hours));
    expect(CATS.map(x => x.id)).toContain(c.category);
    expect(MODES).toContain(c.mode); expect(LEVELS).toContain(c.level);
    expect(c.batches.length).toBeGreaterThanOrEqual(1);
    expect(c.syllabus.length, `${c.id} syllabus modules`).toBeGreaterThanOrEqual(5); expect(c.syllabus.length).toBeLessThanOrEqual(8);
    c.syllabus.forEach(m => { expect(m.title.length).toBeGreaterThan(2); expect(m.topics.length).toBeGreaterThanOrEqual(1); });
    expect(c.outcomes.length).toBeGreaterThanOrEqual(3); expect(c.prerequisites.length).toBeGreaterThanOrEqual(1);
    expect(c.certificate).toContain('Certificate of completion by Future Code');
  });
});
test('every category has at least one course; every licensed activity is covered', () => {
  CATS.forEach(cat => expect(COURSES.some(c => c.category === cat.id), cat.id).toBeTruthy());
});
test('no accreditation / placement-guarantee claims in course copy', () => {
  const text = JSON.stringify(COURSES).toLowerCase();
  for (const bad of ['guaranteed job', 'job guarantee', '100% placement', 'accredited by', 'approved by khda', 'ministry', 'microsoft partner', 'cisco partner'])
    expect(text.includes(bad), bad).toBeFalsy();
});
test('sitemap lists every course page', () => {
  const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  COURSES.forEach(c => expect(sm).toContain('course.html?id=' + c.id));
});
