import { searchAppliances, searchFuels } from '../common/api/api.js'
import { finderContent } from './content.js'
import {
  sanitizeText,
  translate,
  textFieldSchema,
  toProperCase,
  buildLanguageToggleHref
} from '../common/util.js'
import { buildFinderFilterState } from './filters.js'

export const ITEMS_PER_PAGE = 10
const numberFormatter = new Intl.NumberFormat('en-GB')
const EllipsicalPageLimit = 3 // Number of pages to show before and after current page when using ellipses

const cleanQuery = (query) => {
  const cleaned = { ...query }
  Object.keys(cleaned).forEach((key) => {
    if (cleaned[key] === undefined || cleaned[key] === '') {
      delete cleaned[key]
    }
  })
  return cleaned
}

const buildLinks = (
  currentPage,
  totalPages,
  currentQuery,
  searchQuery,
  currentPath,
  language
) => {
  const buildUrl = (page) => {
    const query = cleanQuery({ ...currentQuery, page, search: searchQuery })
    return `?${new URLSearchParams(query).toString()}`
  }

  const paginationLinks = []
  const add = (page, text = page) => {
    paginationLinks.push({
      text,
      href: buildUrl(page),
      isCurrent: page === currentPage
    })
  }

  // Always show page 1
  add(1)

  // Left ellipsis
  if (currentPage - 1 >= EllipsicalPageLimit) {
    paginationLinks.push({ text: '…' }) // No link
  }

  // Middle range: current-1, current, current+1
  for (let page = currentPage - 1; page <= currentPage + 1; page++) {
    if (page > 1 && page < totalPages) {
      add(page)
    }
  }

  // Right ellipsis
  if (currentPage + 1 < totalPages - 1) {
    paginationLinks.push({ text: '…' })
  }

  // Always show last page
  if (totalPages > 1) {
    add(totalPages)
  }

  const languageHref =
    buildLanguageToggleHref(currentPath, language) + buildUrl(currentPage)

  return {
    paginationLinks,
    previousPageUrl: currentPage > 1 ? buildUrl(currentPage - 1) : null,
    nextPageUrl: currentPage < totalPages ? buildUrl(currentPage + 1) : null,
    languageHref
  }
}
/**
 * Controller for the authorised appliances/fuel finder page
 */

export const finderController = {
  async handler(request, h) {
    const { type, language = 'en' } = request.params
    const searchQuery = request.query.search || ''

    // Validate search query against schema to prevent malicious input (e.g. excessively long input, or input with disallowed characters)
    if (searchQuery !== '') {
      const { error } = textFieldSchema.validate(searchQuery)
      if (error) {
        return handleValidationError(error, h)
      }
    }
    // Sanitize text from XSS
    const clean = sanitizeText(searchQuery)
    // Remove any characters that are not letters, numbers, spaces, commas, dots or hyphens
    const sanitizedSearchQuery = clean.replaceAll(/[^a-zA-Z0-9\s.,-]/g, '')

    const currentPage = Math.max(1, Number.parseInt(request.query.page) || 1)

    let pageSpecificRecords, totalRecords, totalPages, validPage

    if (type === 'appliances') {
      // Use the backend search endpoint with pagination
      const certifiedIn = Array.isArray(request.query.certifiedIn)
        ? request.query.certifiedIn
        : request.query.certifiedIn
          ? [request.query.certifiedIn]
          : []
      const fuelsAllowed = Array.isArray(request.query.fuelsAllowed)
        ? request.query.fuelsAllowed
        : request.query.fuelsAllowed
          ? [request.query.fuelsAllowed]
          : []
      const applianceType = Array.isArray(request.query.applianceType)
        ? request.query.applianceType
        : request.query.applianceType
          ? [request.query.applianceType]
          : []

      const result = await searchAppliances({
        query: sanitizedSearchQuery,
        certifiedIn,
        fuelsAllowed,
        applianceType,
        page: currentPage,
        limit: ITEMS_PER_PAGE
      })

      pageSpecificRecords = result.data
      totalRecords = result.pagination.total
      totalPages = result.pagination.totalPages
      validPage = result.pagination.page
    } else {
      // Use the backend search endpoint for fuels with pagination
      const result = await searchFuels({
        query: sanitizedSearchQuery,
        page: currentPage,
        limit: ITEMS_PER_PAGE
      })

      pageSpecificRecords = result.data
      totalRecords = result.pagination.total
      totalPages = result.pagination.totalPages
      validPage = result.pagination.page
    }

    const filterState = buildFinderFilterState({
      query: request.query,
      type,
      language,
      searchQuery: sanitizedSearchQuery
    })

    const showManufacturerAddress =
      type === 'appliances' &&
      sanitizedSearchQuery === '' &&
      !request.query.certifiedIn &&
      !request.query.fuelsAllowed &&
      !request.query.applianceType

    handleTranslationAndCase(
      type,
      pageSpecificRecords,
      language,
      showManufacturerAddress
    )
    const { paginationLinks, previousPageUrl, nextPageUrl, languageHref } =
      buildLinks(
        validPage,
        totalPages,
        request.query,
        sanitizedSearchQuery,
        request.path,
        language
      )
    const pageEndRecord = Math.min(validPage * ITEMS_PER_PAGE, totalRecords)

    return h.view('finder/index', {
      ...finderContent[type][language],
      type,
      language,
      search: finderContent.search, //need to update while handling search options
      sanitizedSearchQuery,
      pageSpecificRecords,
      totalRecords,
      formattedTotalRecords: numberFormatter.format(totalRecords),
      currentPage: validPage,
      totalPages,
      paginationLinks,
      previousPageUrl,
      nextPageUrl,
      pageEndRecord,
      selectedLanguage: language,
      languageHref,
      //backLinkHref: '#' //TODO: add correct back link once home page finalised
      ITEMS_PER_PAGE,
      selectedFilters: filterState.selectedFilters,
      certifiedInOptions: filterState.certifiedInOptions,
      fuelsAllowedOptions: filterState.fuelsAllowedOptions,
      applianceTypeOptions: filterState.applianceTypeOptions,
      showManufacturerAddress
    })
  }
}

// Apply proper case formatting for display
const handleTranslationAndCase = (
  type,
  pageSpecificRecords,
  language,
  showManufacturerAddress = false
) => {
  if (type === 'appliances') {
    pageSpecificRecords.forEach((item) => {
      item.items = translate('fuels', item.items, language)
      item.companyName = toProperCase(item.companyName)
      item.type = translate('applianceTypes', item.type, language)
      item.certifiedIn = translate('countries', item.certifiedIn, language)
      item.manufacturerAddress =
        showManufacturerAddress && Array.isArray(item.fullAddress)
          ? item.fullAddress.filter(Boolean).join(', ')
          : ''
    })
  } else {
    pageSpecificRecords.forEach((item) => {
      item.companyName = toProperCase(item.companyName)
      item.certifiedIn = translate('countries', item.certifiedIn, language)
    })
  }
}

const handleValidationError = (error, h) => {
  console.error('Search query validation error:', error)
  // update the logic here when we have a design for how to handle validation errors on the front end - e.g. do we want to show an error message on the page, or just ignore the search query and show all results? For now, we will just ignore the search query and show all results if there is a validation error
  //TODO - if we want to show an error message on the page, we will need to update the view to display the error message, and pass the error message in the context when rendering the view here
  return h.view('error/index', {
    message: 'Invalid search query',
    details: error
  })
}
