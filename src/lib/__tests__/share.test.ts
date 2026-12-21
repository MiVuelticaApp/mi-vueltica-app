jest.mock('@/components/ui/Toast', () => ({ toast: jest.fn() }));
jest.mock('expo-linking', () => ({ createURL: (path: string) => `mivueltica:/${path}` }));

describe('vuelticaLink', () => {
  const original = process.env.EXPO_PUBLIC_WEB_URL;
  afterEach(() => {
    if (original === undefined) delete process.env.EXPO_PUBLIC_WEB_URL;
    else process.env.EXPO_PUBLIC_WEB_URL = original;
    jest.resetModules();
  });

  const load = (web: string) => {
    process.env.EXPO_PUBLIC_WEB_URL = web;
    let mod!: typeof import('../share');
    jest.isolateModules(() => {
      mod = require('../share');
    });
    return mod.vuelticaLink;
  };

  it('points to the website when EXPO_PUBLIC_WEB_URL is set', () => {
    expect(load('https://mivueltica.cr/')('p-123')).toBe('https://mivueltica.cr/vueltica/p-123');
  });

  it('falls back to the app scheme without it', () => {
    expect(load('')('p-123')).toBe('mivueltica://vueltica/p-123');
  });
});
