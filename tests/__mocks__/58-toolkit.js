const mockCurrencyData = [
  ["Currency"],
  ["USD"],
  ["CNY"],
  ["JPY"],
]

const mockCurrencyExchangeRateData = [
  ["ExCurrency", "cryDef"],
  ["USD", 0.001743],
  ["CNY", 0.14],
  ["JPY", 0.0068],
]

const mockMinBetData = [
  ["Currency", "cryDef", null, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
  ["USD", 0.001743, null, "1:100000", "1:50000", "1:25000", "1:12500", "1:10000", "1:5000", "1:2500", "1:2000", "1:1000", "1:500", "1:250", "1:200", "1:100", "1:50", "1:25", "1:20", "1:10", "1:5", "1:4", "1:2", "1:1", "2:1", "4:1", "5:1", "10:1", "20:1", "25:1", "50:1", "100:1", "500:1", "100000:1", 1],
]

const mockGameDenomBetGoldData = [
  ["id", "minBet", "denomId", "betLevel", "betGold"],
  [1, 1, 1, 1, 1],
  [2, 1, 2, 1, 2],
  [3, 1, 3, 1, 4],
]

const mockMaxDenomData = [
  ["Currency", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29],
  ["USD", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29],
]

jest.mock("58-toolkit", () => ({
  excel: {
    getExcel: jest.fn((filePath, hasHeader, sheetName) => {
      if (filePath.includes("currency.xlsx")) {
        return mockCurrencyData
      }
      if (filePath.includes("currency_exchange_rate.xlsx")) {
        return mockCurrencyExchangeRateData
      }
      if (filePath.includes("minBet.xlsx")) {
        return mockMinBetData
      }
      if (filePath.includes("game_denom_bet_gold.xlsx")) {
        return mockGameDenomBetGoldData
      }
      if (filePath.includes("maxDenom.xlsx")) {
        return mockMaxDenomData
      }
      return []
    }),
  },
  convert: {
    convertExcelToDenomList: jest.fn((excelDenomArray) => {
      return excelDenomArray
        .map((item, index) => {
          if (typeof item === "string" && item.includes(":")) {
            const parts = item.split(":")
            return parseInt(parts[0]) / parseInt(parts[1])
          }
          return item
        })
        .filter((item) => typeof item === "number")
    }),
    convertExcelToExcelDenomList: jest.fn((excelDenomArray) => {
      return excelDenomArray.filter((item) => item !== null)
    }),
    convertListToDenomConvertString: jest.fn((denomList) => denomList.join("|")),
  },
  data: {
    denomIndexToDenomString: jest.fn((index) => `denom_${index}`),
    denomStringToDenomRatio: jest.fn((str) => {
      const match = str.match(/denom_(\d+)/)
      return match ? parseInt(match[1]) : 1
    }),
    minBetList: [1, 3, 5, 9, 10, 15, 20, 25, 30, 40, 50, 88],
    denomIndexList: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29],
    betLevelList: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  },
  file: {
    emptyDir: jest.fn(),
    writeAlter: jest.fn(),
  },
  helpers: {
    decimalPlacesLimit: jest.fn((num, places) => parseFloat(num.toFixed(places))),
  },
}))

jest.mock("cli-color", () => ({
  red: (str) => str,
  green: (str) => str,
  yellow: (str) => str,
  blue: (str) => str,
}))

jest.mock("big.js", () => ({
  Big: jest.fn((val) => ({
    times: jest.fn().mockReturnValue({
      toNumber: () => val * 2,
    }),
  })),
}))

module.exports = {}
