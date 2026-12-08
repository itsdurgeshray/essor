// Static imports give next/image the intrinsic size and a tiny blurDataURL,
// so every photo card shows a soft preview instead of an empty frame while it loads.
import court from '../../public/photo/court.jpg';
import hero from '../../public/photo/hero.jpg';
import hills from '../../public/photo/hills.jpg';
import house from '../../public/photo/house.jpg';
import interior from '../../public/photo/interior.jpg';
import lake from '../../public/photo/lake.jpg';
import meadow from '../../public/photo/meadow.jpg';
import sky from '../../public/photo/sky.jpg';
import tower from '../../public/photo/tower.jpg';

export const photos = { court, hero, hills, house, interior, lake, meadow, sky, tower };
export type PhotoName = keyof typeof photos;

/** Resolve a '/photo/name.jpg' path (as used in content) to its static import. */
export const photo = (path: string) => {
  const img = photos[path.replace(/^\/photo\//, '').replace(/\.jpg$/, '') as PhotoName];
  if (!img) throw new Error(`Unknown photo "${path}": add it to src/lib/photos.ts`);
  return img;
};
