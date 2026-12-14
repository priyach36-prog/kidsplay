import { describe, expect, it } from 'vitest';
import { publicAssetUrl } from '../src/runtime/publicAssetUrl';
describe('bundled deployment URL', () => {
  it('keeps root builds and resolves relative and project bases', () => {
    expect(publicAssetUrl('/audio/story.ogg', '/')).toBe('/audio/story.ogg');
    expect(publicAssetUrl('/assets/open/dog.svg', './')).toBe('./assets/open/dog.svg');
    expect(publicAssetUrl('/audio/story.ogg', '/kidsplay/')).toBe('/kidsplay/audio/story.ogg');
  });
  it('rejects external or non-root-relative inputs', () => {
    expect(() => publicAssetUrl('//other.example/a', './')).toThrow();
    expect(() => publicAssetUrl('https://other.example/a', './')).toThrow();
  });
});
