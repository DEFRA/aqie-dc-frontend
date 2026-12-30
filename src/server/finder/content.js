/**
 * Content and configuration for the appliances finder page
 */

import { config } from '../../config/config.js'

// Appliance finder content. Paragraphs are lists of segments so the template can
// render inline links without embedding copy: { text } or { text, href }.
// `t` applies the language placeholder until Welsh translations are supplied.
const buildApplianceContent = (language, t) => ({
  pageTitle: t(
    'Check if a stove or other solid fuel appliance is certified for use in smoke control areas'
  ),
  heading: t(
    'Check if a stove or other solid fuel appliance is certified for use in smoke control areas'
  ),
  fromLabel: t('From:'),
  department: {
    text: t('Department for Environment, Food and Rural Affairs'),
    href: config.get('DefraUrl')
  },
  lastUpdatedLabel: t('Last updated'),
  lastUpdatedDate: t('14 January 2026'),
  introParagraph: [
    { text: t('When burning solid fuels (including wood) in ') },
    { text: t('smoke control areas'), href: config.get('ScaUrl') },
    { text: t(', you can either:') }
  ],
  introOptions: [
    [
      { text: t('burn a ') },
      { text: t('certified fuel'), href: `/finder/fuels/${language}` },
      { text: t(', or') }
    ],
    [
      {
        text: t(
          'burn uncertified solid fuels (including wood) in a certified appliance'
        )
      }
    ]
  ],
  fuelGuidanceParagraph: [
    {
      text: t(
        'Only use fuels that your appliance is designed to burn. Wood fuels should contain '
      )
    },
    {
      text: t('20% moisture or less'),
      href: config.get('ReadyToBurnMoistureUrl')
    },
    { text: t('. Find out more about burning wood at ') },
    { text: t('Ready to Burn'), href: config.get('ReadyToBurnUrl') },
    { text: '.' }
  ],
  certificationParagraph: [
    { text: t('All the appliances on this list are certified appliances. ') },
    {
      text: t('Learn more about appliance certification'),
      href: `/legal-basis-for-appliances/${language}`
    },
    { text: '.' }
  ],
  searchHeading: t('Search appliances'),
  searchButton: t('Search'),
  searchCategory: t('Search term:'),
  removeSearchText: t('Remove this search term'),
  selectedFiltersHeading: t('Search and filters'),
  authorisedInCategory: t('Certified for use in:'),
  filterByCountry: t('Filter by country (optional)'),
  applyFilter: t('Apply filter'),
  manufacturedBy: t('Manufactured by'),
  fuelsAllowed: t('Fuels allowed'),
  applianceType: t('Appliance type'),
  authorisedIn: t('Certified for use in'),
  noResultsHeading: t(
    'No results found. Check your search terms and applied filters.'
  ),
  noResultsDetail: t(
    "If an appliance doesn't appear on this list, it is not certified for use in smoke control areas."
  ),
  showing: t('Showing'),
  to: t('to'),
  of: t('of'),
  records: t('appliances'),
  clearFilters: t('Clear search and filters')
})

export const finderContent = {
  appliances: {
    en: buildApplianceContent('en', (text) => text),
    cy: buildApplianceContent('cy', (text) => `${text}--CY`)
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
      authorisedIn: 'Certified in',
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
      authorisedIn: 'Certified in--CY',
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
