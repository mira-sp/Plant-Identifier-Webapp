import { REGIONS, type Region } from '@/lib/schema';
import { MAP_HEIGHT, MAP_WIDTH, REGION_PATHS } from './world-map-paths';

// Bundled SVG map: no map tiles, no network requests, works offline.
// Regions where the plant is native are shaded.

export default function PlantMap({ regions }: { regions: Region[] }) {
  if (regions.length === 0) {
    return <p className="text-gray-500">No native regions available.</p>;
  }

  const native = new Set(regions);

  return (
    <figure>
      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="w-full h-auto"
        role="img"
        aria-label={`World map. Native regions: ${regions.join(', ')}`}
      >
        {REGIONS.map((region) => (
          <path
            key={region}
            d={REGION_PATHS[region]}
            data-region={region}
            data-native={native.has(region)}
            className={native.has(region) ? 'fill-primary' : 'fill-gray-200'}
            stroke="white"
            strokeWidth={0.5}
          >
            <title>{region}</title>
          </path>
        ))}
      </svg>
      <figcaption className="mt-3 flex flex-wrap justify-center gap-2">
        {regions.map((region) => (
          <span key={region} className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
            {region}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
