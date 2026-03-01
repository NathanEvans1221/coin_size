const {
  initSingleMinBet,
  minBetToExcelDenomListMap,
  minBetCurrencyToDefaultDenomIndexMap,
  minBetCurrencyToDefaultDenomNthMap,
} = require("../../src/minBet")

describe("minBet.js", () => {
  beforeEach(() => {
    minBetToExcelDenomListMap.clear()
    minBetCurrencyToDefaultDenomIndexMap.clear()
    minBetCurrencyToDefaultDenomNthMap.clear()
  })

  test("initSingleMinBet should initialize minBet data", () => {
    initSingleMinBet()
    expect(minBetToExcelDenomListMap.size).toBeGreaterThan(0)
  })

  test("minBetToExcelDenomListMap should contain USD minBet data", () => {
    initSingleMinBet()
    const key = "1-USD"
    expect(minBetToExcelDenomListMap.has(key)).toBe(true)
  })

  test("minBetCurrencyToDefaultDenomIndexMap should contain default denom indices", () => {
    initSingleMinBet()
    expect(minBetCurrencyToDefaultDenomIndexMap.size).toBeGreaterThan(0)
  })

  test("minBetCurrencyToDefaultDenomNthMap should contain default denom nth values", () => {
    initSingleMinBet()
    expect(minBetCurrencyToDefaultDenomNthMap.size).toBeGreaterThan(0)
  })

  test("minBetToExcelDenomListMap should be a Map", () => {
    expect(minBetToExcelDenomListMap instanceof Map).toBe(true)
  })
})
