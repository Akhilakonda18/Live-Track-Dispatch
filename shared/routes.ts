import { z } from 'zod';

export const api = {
  // We'll rely mostly on websockets, but here's a health check
  health: {
    check: {
      method: 'GET' as const,
      path: '/api/health',
      responses: {
        200: z.object({ status: z.string() }),
      },
    },
  },
};
