/**
 * Content and configuration for the appliances finder page
 */

import { config } from '../../config/config.js'

export const finderContent = {
  appliances: {
    en: {
      pageTitle:
        'Check if a stove or other solid fuel appliance is certified for use in smoke control areas',
      heading:
        'Check if a stove or other solid fuel appliance is certified for use in smoke control areas',
      fromLabel: 'From:',
      department: {
        text: 'Department for Environment, Food and Rural Affairs',
        href: config.get('DefraUrl')
      },
      lastUpdatedLabel: 'Last updated',
      lastUpdatedDate: '14 January 2026',
      introParagraph: [
        { text: 'When burning solid fuels (including wood) in ' },
        { text: 'smoke control areas', href: config.get('ScaUrl') },
        { text: ', you can either:' }
      ],
      introOptions: [
        [
          { text: 'burn a ' },
          { text: 'certified fuel', href: '/finder/fuels/en' },
          { text: ', or' }
        ],
        [
          {
            text: 'burn uncertified solid fuels (including wood) in a certified appliance'
          }
        ]
      ],
      fuelGuidanceParagraph: [
        {
          text: 'Only use fuels that your appliance is designed to burn. Wood fuels should contain '
        },
        {
          text: '20% moisture or less',
          href: config.get('ReadyToBurnMoistureUrl')
        },
        { text: '. Find out more about burning wood at ' },
        { text: 'Ready to Burn', href: config.get('ReadyToBurnUrl') },
        { text: '.' }
      ],
      certificationParagraph: [
        { text: 'All the appliances on this list are certified appliances. ' },
        {
          text: 'Learn more about appliance certification',
          href: '/legal-basis-for-appliances/en'
        },
        { text: '.' }
      ],
      searchHeading: 'Search appliances',
      searchButton: 'Search',
      searchCategory: 'Search term:',
      removeSearchText: 'Remove this search term',
      selectedFiltersHeading: 'Search and filters',
      certifiedInCategory: 'Certified for use in:',
      filterByCountry: 'Filter by country (optional)',
      applyFilter: 'Apply filter',
      manufacturedBy: 'Manufactured by',
      fuelsAllowed: 'Fuels allowed',
      certifiedIn: 'Certified for use in',
      noResultsHeading:
        'No results found. Check your search terms and applied filters.',
      noResultsDetail:
        "If an appliance doesn't appear on this list, it is not certified for use in smoke control areas.",
      showing: 'Showing',
      to: 'to',
      of: 'of',
      records: 'appliances',
      clearFilters: 'Clear search and filters'
    },
    cy: {
      pageTitle:
        'Check if a stove or other solid fuel appliance is certified for use in smoke control areas--CY',
      heading:
        'Check if a stove or other solid fuel appliance is certified for use in smoke control areas--CY',
      fromLabel: 'From:--CY',
      department: {
        text: 'Department for Environment, Food and Rural Affairs--CY',
        href: config.get('DefraUrl')
      },
      lastUpdatedLabel: 'Last updated--CY',
      lastUpdatedDate: '14 January 2026--CY',
      introParagraph: [
        { text: 'When burning solid fuels (including wood) in --CY' },
        { text: 'smoke control areas--CY', href: config.get('ScaUrl') },
        { text: ', you can either:--CY' }
      ],
      introOptions: [
        [
          { text: 'burn a --CY' },
          { text: 'certified fuel--CY', href: '/finder/fuels/cy' },
          { text: ', or--CY' }
        ],
        [
          {
            text: 'burn uncertified solid fuels (including wood) in a certified appliance--CY'
          }
        ]
      ],
      fuelGuidanceParagraph: [
        {
          text: 'Only use fuels that your appliance is designed to burn. Wood fuels should contain --CY'
        },
        {
          text: '20% moisture or less--CY',
          href: config.get('ReadyToBurnMoistureUrl')
        },
        { text: '. Find out more about burning wood at --CY' },
        { text: 'Ready to Burn--CY', href: config.get('ReadyToBurnUrl') },
        { text: '.--CY' }
      ],
      certificationParagraph: [
        {
          text: 'All the appliances on this list are certified appliances. --CY'
        },
        {
          text: 'Learn more about appliance certification--CY',
          href: '/legal-basis-for-appliances/cy'
        },
        { text: '.--CY' }
      ],
      searchHeading: 'Search appliances--CY',
      searchButton: 'Search--CY',
      searchCategory: 'Search term:--CY',
      removeSearchText: 'Remove this search term--CY',
      selectedFiltersHeading: 'Search and filters--CY',
      certifiedInCategory: 'Certified for use in:--CY',
      filterByCountry: 'Filter by country (optional)--CY',
      applyFilter: 'Apply filter--CY',
      manufacturedBy: 'Manufactured by--CY',
      fuelsAllowed: 'Fuels allowed--CY',
      certifiedIn: 'Certified for use in--CY',
      noResultsHeading:
        'No results found. Check your search terms and applied filters.--CY',
      noResultsDetail:
        "If an appliance doesn't appear on this list, it is not certified for use in smoke control areas.--CY",
      showing: 'Showing--CY',
      to: 'to--CY',
      of: 'of--CY',
      records: 'appliances--CY',
      clearFilters: 'Clear search and filters--CY'
    }
  },
  fuels: {
    en: {
      pageTitle: 'Find certified fuels for use in smoke control areas',
      heading: 'Find certified fuels for use in smoke control areas',
      // Page descriptions
      descriptions: [
        {
          text: 'From ',
          linkText: 'Department for Environment, Food and Rural Affairs',
          linkHref: config.get('DefraUrl')
        },
        {
          text: 'Fuels on this list have been reviewed by an approved certification body and certified for use in ',
          linkText: 'smoke control areas',
          linkHref: config.get('ScaUrl')
        },
        {
          text: 'Not all fuels are certified in all UK nations. Each fuel record will explain which national authorisations apply.',
          isPlainText: true
        },
        {
          text: 'You can also find ',
          linkText:
            'find certified fireplaces, stoves and other fuel burning appliances for use in smoke control areas.',
          linkHref: '/finder/appliances/en'
        }
      ],
      manufacturedBy: 'Manufactured by',
      fuelID: 'Fuels ID',
      certifiedIn: 'Certified in',
      noResultsHeading:
        'No results found. Check your search terms and applied filters.',
      noResultsDetail:
        "If a fuel doesn't appear on this list, it is not certified for use in smoke control areas.",
      showing: 'Showing',
      to: 'to',
      of: 'of',
      records: 'records',
      clearFilters: 'Clear filters'
    },
    cy: {
      pageTitle: 'Find certified fuels for use in smoke control areas--CY',
      heading: 'Find certified fuels for use in smoke control areas--CY',
      // Page descriptions
      descriptions: [
        {
          text: 'From --CY',
          linkText: 'Department for Environment, Food and Rural Affairs--CY',
          linkHref: config.get('DefraUrl')
        },
        {
          text: 'Fuels on this list have been reviewed by an approved certification body and certified for use in --CY',
          linkText: 'smoke control areas--CY',
          linkHref: config.get('ScaUrl')
        },
        {
          text: 'Not all fuels are certified in all UK nations. Each fuel record will explain which national authorisations apply.--CY',
          isPlainText: true
        },
        {
          text: 'You can also find --CY',
          linkText:
            'find certified fireplaces, stoves and other fuel burning appliances for use in smoke control areas.--CY',
          linkHref: '/finder/appliances/cy'
        }
      ],
      manufacturedBy: 'Manufactured by--CY',
      fuelID: 'Fuels ID--CY',
      certifiedIn: 'Certified in--CY',
      noResultsHeading:
        'No results found. Check your search terms and applied filters.--CY',
      noResultsDetail:
        "If a fuel doesn't appear on this list, it is not certified for use in smoke control areas.--CY",
      showing: 'Showing--CY',
      to: 'to--CY',
      of: 'of--CY',
      records: 'records--CY',
      clearFilters: 'Clear filters--CY'
    }
  }
}
