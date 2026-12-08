export const DECADE_LABELS: Record<string, [number, number]> = {
  "2020s": [2020, 2029],
  "2010s": [2010, 2019],
  "2000s": [2000, 2009],
  "1990s": [1990, 1999],
  "1980s": [1980, 1989],
  "Pre-1980": [1900, 1979],
}

export function datasetCsvUrl(bibtex: string, dataRelease: string) {
  return `https://github.com/SemanticPriming/semanticprimeR/releases/download/${dataRelease}/${bibtex}.csv`
}
