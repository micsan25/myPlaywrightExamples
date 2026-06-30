import type { z } from 'zod';
import { APIResponse, expect } from '@playwright/test';

export async function validateResponse<T>(
  response: APIResponse,
  schema: z.ZodType<T>,
  expectedStatus?: number
): Promise<T> {
  if (expectedStatus) {
    expect(response.status()).toBe(expectedStatus);
  } else {
    expect(response.ok()).toBeTruthy();
  }
  const body = await response.json();
  return schema.parse(body);
}
