import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// Fuera de Next, `cacheLife` no existe: en las pruebas no hace nada.
vi.mock("next/cache", () => ({ cacheLife: () => {} }));

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});
