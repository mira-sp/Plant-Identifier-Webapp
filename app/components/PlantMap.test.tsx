// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { REGIONS } from '@/lib/schema';
import PlantMap from './PlantMap';
import { REGION_PATHS } from './world-map-paths';

describe('PlantMap', () => {
  it('shades only the native regions', () => {
    const { container } = render(<PlantMap regions={['Europe', 'Asia']} />);

    const shaded = [...container.querySelectorAll('path[data-native="true"]')].map((path) =>
      path.getAttribute('data-region')
    );
    expect(shaded).toEqual(['Europe', 'Asia']);
    expect(container.querySelectorAll('path')).toHaveLength(REGIONS.length);
  });

  it('describes the map for screen readers and lists the regions', () => {
    render(<PlantMap regions={['Africa']} />);
    expect(screen.getByRole('img', { name: 'World map. Native regions: Africa' })).toBeInTheDocument();
    expect(screen.getByText('Africa', { selector: 'figcaption span' })).toBeInTheDocument();
  });

  it('says so when no regions are known', () => {
    render(<PlantMap regions={[]} />);
    expect(screen.getByText('No native regions available.')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('has an outline for every region', () => {
    for (const region of REGIONS) expect(REGION_PATHS[region]).toMatch(/^M[\d .LMZ]+$/);
  });
});
