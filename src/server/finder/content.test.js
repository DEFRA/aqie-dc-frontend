// tests/content.test.js
import { describe, it, expect, vi } from 'vitest'

// Mock config before importing the module under test
vi.mock('../src/config/config.js', () => {
  return {
    config: {
      get: vi.fn((key) => {
        if (key === 'DefraUrl') return 'https://defra.example.test'
        if (key === 'ScaUrl') return 'https://sca.example.test'
        return ''
      })
    }
  }
})

describe('finderContent', async () => {
  // Import after mocks are set up
  const { finderContent } = await import('./content.js')

  it('exposes the redesigned appliances/en content with config-driven links', () => {
    const c = finderContent.appliances.en
    const linkOf = (segments, text) =>
      segments.find((segment) => segment.text === text)?.href

    expect(c.heading).toBe(
      'Check if a stove or other solid fuel appliance is certified for use in smoke control areas'
    )
    expect(c.department.href).toBe(
      'https://www.gov.uk/government/organisations/department-for-environment-food-rural-affairs'
    )
    expect(c.lastUpdatedDate).toBe('14 January 2026')
    expect(linkOf(c.introParagraph, 'smoke control areas')).toBe(
      'https://www.gov.uk/smoke-control-area-rules'
    )
    expect(linkOf(c.introOptions[0], 'certified fuel')).toBe('/finder/fuels/en')
    expect(linkOf(c.fuelGuidanceParagraph, '20% moisture or less')).toBe(
      'https://www.readytoburn.org/consumers/advice-hub/measuring-firewood-moisture-content/'
    )
    expect(linkOf(c.fuelGuidanceParagraph, 'Ready to Burn')).toBe(
      'https://www.readytoburn.org/'
    )
    expect(
      linkOf(
        c.certificationParagraph,
        'Learn more about appliance certification'
      )
    ).toBe('/legal-basis-for-appliances/en')
    expect(c.clearFilters).toBe('Clear search and filters')
  })

  it('links appliances/cy content to Welsh internal pages', () => {
    const c = finderContent.appliances.cy
    expect(c.introOptions[0][1].href).toBe('/finder/fuels/cy')
    expect(c.introOptions[0][1].text).toBe('certified fuel--CY')
    expect(c.certificationParagraph[1].href).toBe(
      '/legal-basis-for-appliances/cy'
    )
    expect(c.certificationParagraph[1].text).toBe(
      'Learn more about appliance certification--CY'
    )
    expect(c.department.text).toBe(
      'Department for Environment, Food and Rural Affairs--CY'
    )
  })

  it('exposes fuels/en content with resolved config links', () => {
    const c = finderContent.fuels.en
    expect(c.pageTitle).toMatch(/Find certified fuels/i)
    expect(c.descriptions[0].linkHref).toBe(
      'https://www.gov.uk/government/organisations/department-for-environment-food-rural-affairs'
    )
    expect(c.descriptions[1].linkHref).toBe(
      'https://www.gov.uk/smoke-control-area-rules'
    )
    expect(c.descriptions.at(-1).linkHref).toBe('/finder/appliances/en')
  })

  it('provides Welsh variants (cy) for both finders', () => {
    expect(finderContent.appliances.cy.pageTitle).toMatch(/--CY$/)
    expect(finderContent.fuels.cy.pageTitle).toMatch(/--CY$/)
  })
})
