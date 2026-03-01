const { initGameDenomBetGold, betGoldMap, betGoldIdMap } = require("../../src/gameDenomBetGold")

describe("gameDenomBetGold.js", () => {
  beforeEach(() => {
    betGoldMap.clear()
    betGoldIdMap.clear()
  })

  test("initGameDenomBetGold should load game denom bet gold data from Excel", () => {
    initGameDenomBetGold()
    expect(betGoldMap.size).toBeGreaterThan(0)
  })

  test("betGoldMap should contain correct data structure", () => {
    initGameDenomBetGold()
    const firstEntry = betGoldMap.get(1)
    expect(firstEntry).toHaveProperty("id")
    expect(firstEntry).toHaveProperty("minBet")
    expect(firstEntry).toHaveProperty("denomId")
    expect(firstEntry).toHaveProperty("betLevel")
    expect(firstEntry).toHaveProperty("betGold")
  })

  test("betGoldIdMap should be populated with keys", () => {
    initGameDenomBetGold()
    expect(betGoldIdMap.size).toBeGreaterThan(0)
  })

  test("betGoldIdMap should have correct key format", () => {
    initGameDenomBetGold()
    const key = "1-1-1"
    expect(betGoldIdMap.has(key)).toBe(true)
  })

  test("betGoldMap and betGoldIdMap should be Maps", () => {
    expect(betGoldMap instanceof Map).toBe(true)
    expect(betGoldIdMap instanceof Map).toBe(true)
  })
})
