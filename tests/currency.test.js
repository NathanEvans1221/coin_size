const { initCurrency, currencyList } = require("../../src/currency")

describe("currency.js", () => {
  beforeEach(() => {
    currencyList.length = 0
  })

  test("initCurrency should load currency list from Excel", () => {
    initCurrency()
    expect(currencyList.length).toBeGreaterThan(0)
    expect(currencyList).toContain("USD")
    expect(currencyList).toContain("CNY")
    expect(currencyList).toContain("JPY")
  })

  test("currencyList should be exported as array", () => {
    expect(Array.isArray(currencyList)).toBe(true)
  })
})
