export const CONFIG = {
  EXCHANGE: "MONAD_KURU" as const,
  SOURCE: "monad-kuru" as const,
  TYPE: "DEX" as const,
  CHAIN: "monad" as const,
  PORT: parseInt(process.env.PORT || "9704", 10),
  SERVICE_NAME: "GENESIS-INGESTOR-MONAD-KURU",
  API_URL: "https://api.kuru.finance/v1/markets",
  TICKER_URL: "",
  INGESTION_GATE_URL: process.env.INGESTION_GATE_URL || "http://genesis-ingestion-gate:8700/ingest",
  FETCH_TIMEOUT_MS: parseInt(process.env.FETCH_TIMEOUT_MS || "10000", 10),
  VERSION: "2.0.0-sf",
};
