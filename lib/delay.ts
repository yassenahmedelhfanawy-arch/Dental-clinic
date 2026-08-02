// Simulates network latency for mock data calls so loading states are
// visible during development, the same way a real API would behave.
export function delay(ms: number = 350): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
