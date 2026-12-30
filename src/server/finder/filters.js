import { finderContent } from './content.js'
import { lookupData } from '../common/content.js'
// Build filter options with checked status
const getFilterOptions = (category, language, selectedValues = []) => {
  return lookupData[category].map((item) => ({
    value: item.key,
    text: item[language],
    checked: selectedValues.includes(item.key.toLowerCase())
  }))
}

// Get selected values from query
const getSelectedValues = (queryValue) => {
  if (Array.isArray(queryValue)) {
    return queryValue.map((value) => value.trim().toLowerCase())
  }
  if (queryValue) {
    return [queryValue.trim().toLowerCase()]
  }
  return []
}

// Build link to remove individual filter
export const buildQueryStringWithoutValue = (
  keyToRemove,
  removeValue,
  query
) => {
  const params = []
  for (const [key, value] of Object.entries(query)) {
    if (key === keyToRemove) {
      const values = Array.isArray(value) ? value : [value]
      values
        .filter((queryValue) => queryValue !== removeValue)
        .forEach((queryValue) =>
          params.push(`${key}=${encodeURIComponent(queryValue)}`)
        )
    } else if (Array.isArray(value)) {
      value.forEach((queryValue) =>
        params.push(`${key}=${encodeURIComponent(queryValue)}`)
      )
    } else {
      params.push(`${key}=${encodeURIComponent(value)}`)
    }
  }
  return params.join('&')
}

// Build selected filter items for display
const buildSelectedItems = (options, selectedValues, query, queryKey) =>
  options
    .filter((option) => selectedValues.includes(option.value))
    .map((option) => ({
      href: `?${buildQueryStringWithoutValue(queryKey, option.value, query)}`,
      text: option.text
    }))

// Build selected filters for display
const buildSelectedFilters = ({
  type,
  language,
  query,
  searchQuery,
  certifiedInOptions,
  selectedCertifiedIn
}) => {
  const certifiedInSelectedItems = buildSelectedItems(
    certifiedInOptions,
    selectedCertifiedIn,
    query,
    'certifiedIn'
  )
  const content = finderContent[type][language]
  const categories = []
  // The appliance finder shows the search term alongside filters in the grey box
  if (type === 'appliances' && searchQuery) {
    categories.push({
      heading: { text: content.searchCategory },
      items: [
        {
          href: `?${buildQueryStringWithoutValue('search', query.search, query)}`,
          text: searchQuery,
          removeText: content.removeSearchText
        }
      ]
    })
  }
  if (certifiedInSelectedItems.length > 0) {
    categories.push({
      heading: { text: content.certifiedInCategory ?? content.certifiedIn },
      items: certifiedInSelectedItems
    })
  }

  return {
    ...(content.selectedFiltersHeading && {
      heading: { text: content.selectedFiltersHeading }
    }),
    clearLink: {
      text: content.clearFilters,
      href: `/finder/${type}/${language}`
    },
    categories
  }
}

// Build filter state (selected filter values and checkboxoptions) for finder page
export const buildFinderFilterState = ({
  query,
  type,
  language,
  searchQuery = ''
}) => {
  const selectedCertifiedIn = getSelectedValues(query.certifiedIn)
  const certifiedInOptions = getFilterOptions(
    'countries',
    language,
    selectedCertifiedIn
  )
  const selectedFilters = buildSelectedFilters({
    type,
    language,
    query,
    searchQuery,
    certifiedInOptions,
    selectedCertifiedIn
  })
  return {
    selectedCertifiedIn,
    selectedFilters,
    certifiedInOptions
  }
}
