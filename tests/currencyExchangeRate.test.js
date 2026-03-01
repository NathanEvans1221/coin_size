const { initCurrencyExchangeRate, currencyExchangeRateMap } = require("../../src/currencyExchangeRate")

describe("currencyExchangeRate.js", () => {
  beforeEach(() => {
    currencyExchangeRateMap.clear()
  })

  test("initCurrencyExchangeRate should load exchange rates from Excel", () => {
    initCurrencyExchangeRate()
    expect(currencyExchangeRateMap.size).toBeGreaterThan(0)
    expect(currencyExchangeRateMap.get("USD")).toBeDefined()
    expect(currencyExchangeRateMap.get("CNY")).toBeDefined()
  })

  test("currencyExchangeRateMap should contain correct exchange rates", () => {
    initCurrencyExchangeRate()
    expect(currencyExchangeRateMap.get("USD")).toBe(0.001743)
    expect(currencyExchangeRateMap.get("CNY")).toBe(0.14)
  })

  test("currencyExchangeRateMap should be a Map", () => {
    expect(currencyExchangeRateMap instanceof Map).toBe(true)
  })
})
