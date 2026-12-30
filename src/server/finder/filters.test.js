import { describe, it, expect, beforeEach } from 'vitest'
// ---------------------------------------------
// Shared imports for parts of the test file
// ---------------------------------------------
let buildFinderFilterState
let buildQueryStringWithoutValue

beforeEach(async () => {
  const mod = await import('./filters.js')
  buildFinderFilterState = mod.buildFinderFilterState
  buildQueryStringWithoutValue = mod.buildQueryStringWithoutValue
})

// -----------------------------------------------------
// SECTION 2 — CERTIFIED IN / FUELS / APPLIANCE TYPE
// -----------------------------------------------------
describe('finder filters – certifiedIn and search', () => {
  it('builds selected values from query correctly', () => {
    const state = buildFinderFilterState({
      query: {
        certifiedIn: ['england', 'wales'],
        search: 'abc',
        page: '2'
      },
      type: 'appliances',
      language: 'en'
    })

    expect(state.selectedCertifiedIn).toEqual(['england', 'wales'])

    expect(
      state.certifiedInOptions.find((o) => o.value === 'england')?.checked
    ).toBe(true)
    expect(state.selectedFilters.clearLink.href).toBe('/finder/appliances/en')
    expect(state.selectedFilters.categories.length).toBe(1)
  })

  it('removal links preserve other query parameters', () => {
    const state = buildFinderFilterState({
      query: {
        certifiedIn: ['england', 'wales'],
        search: 'term'
      },
      type: 'appliances',
      language: 'en'
    })

    const cat = state.selectedFilters.categories.find(
      (c) => c.heading.text === 'Certified for use in:'
    )

    expect(cat.items[0].href).toContain('certifiedIn=wales')
    expect(cat.items[0].href).toContain('search=term')
  })

  it('shows the appliance search term in the grey box with a removal link', () => {
    const state = buildFinderFilterState({
      query: { search: 'arrow', certifiedIn: 'england', page: '2' },
      type: 'appliances',
      language: 'en',
      searchQuery: 'arrow'
    })

    const [searchCategory, countryCategory] = state.selectedFilters.categories
    expect(state.selectedFilters.heading).toEqual({
      text: 'Search and filters'
    })
    expect(searchCategory.heading.text).toBe('Search term:')
    expect(searchCategory.items).toEqual([
      {
        text: 'arrow',
        href: '?certifiedIn=england&page=2',
        removeText: 'Remove this search term'
      }
    ])
    expect(countryCategory.heading.text).toBe('Certified for use in:')
    expect(countryCategory.items[0].text).toBe('England')
    expect(state.selectedFilters.clearLink).toEqual({
      text: 'Clear search and filters',
      href: '/finder/appliances/en'
    })
  })

  it('does not add a search category for fuels', () => {
    const state = buildFinderFilterState({
      query: { search: 'coal' },
      type: 'fuels',
      language: 'en',
      searchQuery: 'coal'
    })

    expect(state.selectedFilters.categories).toEqual([])
    expect(state.selectedFilters.heading).toBeUndefined()
  })
})

// -----------------------------------------------------
// QUERY STRING HANDLER — FULL COVERAGE
// -----------------------------------------------------
describe('buildQueryStringWithoutValue – full coverage', () => {
  it('removes only the specified value', () => {
    const q = { certifiedIn: ['england', 'wales'], search: 'abc' }
    expect(buildQueryStringWithoutValue('certifiedIn', 'wales', q)).toBe(
      'certifiedIn=england&search=abc'
    )
  })

  it('removes non-array value correctly', () => {
    expect(
      buildQueryStringWithoutValue('manufacturer', 'acme', {
        manufacturer: 'acme',
        search: 'term'
      })
    ).toBe('search=term')
  })

  it('retains params if remove value not found', () => {
    const q = { certifiedIn: ['england', 'wales'], page: '1' }
    expect(buildQueryStringWithoutValue('certifiedIn', 'scotland', q)).toBe(
      'certifiedIn=england&certifiedIn=wales&page=1'
    )
  })

  it('handles mixed arrays and strings appropriately', () => {
    const q = {
      certifiedIn: 'england',
      page: '3'
    }
    expect(buildQueryStringWithoutValue('certifiedIn', 'england', q)).toBe(
      'page=3'
    )
  })
})
