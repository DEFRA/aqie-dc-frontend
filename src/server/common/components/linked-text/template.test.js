import { renderComponent } from '../../test-helpers/component-helpers.js'

describe('Linked text Component', () => {
  test('Should render text segments inline with links where an href is given', () => {
    const $component = renderComponent('linked-text', {
      segments: [
        { text: 'Burn a ' },
        { text: 'certified fuel', href: '/finder/fuels/en' },
        { text: ', or' }
      ]
    })

    const $link = $component('a.govuk-link')
    expect($link).toHaveLength(1)
    expect($link.attr('href')).toBe('/finder/fuels/en')
    expect($component.root().text()).toBe('Burn a certified fuel, or')
  })
})
