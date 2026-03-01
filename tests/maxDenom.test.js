const { initMaxDenom, maxDenomMap } = require("../../src/maxDenom")

describe("maxDenom.js", () => {
  beforeEach(() => {
    maxDenomMap.clear()
  })

  test("initMaxDenom should load max denom data from Excel", () => {
    initMaxDenom()
    expect(maxDenomMap.size).toBeGreaterThan(0)
  })

  test("maxDenomMap should contain USD max denom data", () => {
    initMaxDenom()
    expect(maxDenomMap.has("USD")).toBe(true)
  })

  test("maxDenomMap values should be arrays", () => {
    initMaxDenom()
    const usdDenomList = maxDenomMap.get("USD")
    expect(Array.isArray(usdDenomList)).toBe(true)
  })

  test("maxDenomMap should be a Map", () => {
    expect(maxDenomMap instanceof Map).toBe(true)
  })
})
