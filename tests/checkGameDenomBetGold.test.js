const { checkGameDenomBetGold } = require("../../src/checkGameDenomBetGold")

describe("checkGameDenomBetGold.js", () => {
  test("checkGameDenomBetGold should execute without errors", () => {
    expect(() => {
      checkGameDenomBetGold()
    }).not.toThrow()
  })

  test("checkGameDenomBetGold should generate SQL file", () => {
    const fs = require("fs")
    const path = require("path")

    checkGameDenomBetGold()

    const outputPath = path.join(__dirname, "../../output/diff.sql")
    expect(fs.existsSync(outputPath)).toBe(true)
  })
})
