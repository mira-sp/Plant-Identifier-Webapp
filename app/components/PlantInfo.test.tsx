// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import type { PlantResult } from '@/lib/schema';
import { fakeDetails } from '@/test/mocks/ollama';
import PlantInfo from './PlantInfo';

const plant: PlantResult = {
  name: 'Swiss cheese plant',
  scientificName: 'Monstera deliciosa',
  ...fakeDetails,
  nativeRegions: ['North America', 'South America']
};

describe('PlantInfo', () => {
  it('shows the name and the overview first', () => {
    render(<PlantInfo plantData={plant} />);
    expect(screen.getByRole('heading', { name: 'Swiss cheese plant' })).toBeInTheDocument();
    expect(screen.getByText('Monstera deliciosa')).toBeInTheDocument();
    expect(screen.getByText(plant.description)).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');
  });

  it('switches between tabs', async () => {
    const user = userEvent.setup();
    render(<PlantInfo plantData={plant} />);

    await user.click(screen.getByRole('tab', { name: 'Care Info' }));
    expect(screen.getByText('Bright, indirect light')).toBeInTheDocument();
    expect(screen.queryByText(plant.description)).not.toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Native Regions' }));
    expect(screen.getByRole('img', { name: 'World map. Native regions: North America, South America' })).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Fun Facts' }));
    expect(screen.getByText('Its fruit is edible when ripe.')).toBeInTheDocument();
  });

  it('labels the care fields', async () => {
    const user = userEvent.setup();
    render(<PlantInfo plantData={plant} />);
    await user.click(screen.getByRole('tab', { name: 'Care Info' }));

    const labels = screen.getAllByRole('term').map((term) => term.textContent);
    expect(labels).toEqual(['Light', 'Water', 'Temperature', 'Soil', 'Humidity']);
    expect(screen.getByText('Medium to high')).toBeInTheDocument();
  });

  it('links each tab to its panel', async () => {
    const user = userEvent.setup();
    render(<PlantInfo plantData={plant} />);
    expect(screen.getByRole('tablist', { name: 'Plant information' })).toBeInTheDocument();

    const panel = screen.getByRole('tabpanel', { name: 'Overview' });
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-controls', panel.id);

    await user.click(screen.getByRole('tab', { name: 'Fun Facts' }));
    expect(screen.getByRole('tabpanel', { name: 'Fun Facts' })).toBeInTheDocument();
  });

  it('moves between tabs with the arrow keys, Home and End', async () => {
    const user = userEvent.setup();
    render(<PlantInfo plantData={plant} />);

    await user.tab();
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Care Info' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Care Info' })).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{End}');
    expect(screen.getByRole('tab', { name: 'Fun Facts' })).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveFocus();

    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('tab', { name: 'Fun Facts' })).toHaveFocus();

    await user.keyboard('{Home}');
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveFocus();
  });

  it('keeps only the selected tab in the tab order', () => {
    render(<PlantInfo plantData={plant} />);
    const tabIndexes = screen.getAllByRole('tab').map((tab) => tab.getAttribute('tabindex'));
    expect(tabIndexes).toEqual(['0', '-1', '-1', '-1']);
  });
});
