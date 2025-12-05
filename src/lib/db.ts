import { PrismaClient } from '@prisma/client';

// PrismaClient is attached to the `global` object in development to prevent
// exhausting your database connection limit.
//
// Learn more:
// https://pris.ly/d/help/next-js-best-practices

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'error', 'warn']
        : ['error'],
    errorFormat: 'pretty',
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

// Graceful shutdown
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});

// Database connection helper
export async function connectToDatabase() {
  try {
    await prisma.$connect();
    console.info('Database connected successfully');
  } catch (error) {
    console.error('Failed to connect to database:', error);
    throw error;
  }
}

// Database health check
export async function checkDatabaseHealth() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { status: 'healthy', timestamp: new Date() };
  } catch (error) {
    console.error('Database health check failed:', error);
    return { status: 'unhealthy', error: String(error), timestamp: new Date() };
  }
}

// Transaction helper with retry logic
export async function executeTransaction<T>(
  callback: (tx: Omit<PrismaClient, '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'>) => Promise<T>,
  maxRetries = 3
): Promise<T> {
  let lastError: Error | undefined;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await prisma.$transaction(callback, {
        maxWait: 5000, // 5 seconds
        timeout: 30000, // 30 seconds
        isolationLevel: 'ReadCommitted',
      });
    } catch (error) {
      lastError = error as Error;
      console.error(`Transaction attempt ${attempt} failed:`, error);

      if (attempt < maxRetries) {
        // Exponential backoff
        await new Promise((resolve) => setTimeout(resolve, Math.pow(2, attempt) * 1000));
      }
    }
  }

  throw lastError || new Error('Transaction failed after maximum retries');
}

// Batch operations helper
export async function batchOperations<T>(
  items: T[],
  operation: (batch: T[]) => Promise<void>,
  batchSize = 100
) {
  const batches = [];
  for (let i = 0; i < items.length; i += batchSize) {
    batches.push(items.slice(i, i + batchSize));
  }

  for (const batch of batches) {
    await operation(batch);
  }
}

// Pagination helper
export interface PaginationOptions {
  page: number;
  pageSize: number;
}

export interface PaginationResult<T> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export async function paginate<T>(
  model: any,
  options: PaginationOptions & { where?: any; orderBy?: any; include?: any }
): Promise<PaginationResult<T>> {
  const { page = 1, pageSize = 10, where, orderBy, include } = options;

  const skip = (page - 1) * pageSize;
  const take = pageSize;

  const [total, data] = await Promise.all([
    model.count({ where }),
    model.findMany({
      where,
      orderBy,
      include,
      skip,
      take,
    }),
  ]);

  const totalPages = Math.ceil(total / pageSize);

  return {
    data,
    pagination: {
      total,
      page,
      pageSize,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    },
  };
}

// Soft delete helper
export async function softDelete(model: any, id: string) {
  return model.update({
    where: { id },
    data: {
      deletedAt: new Date(),
      isActive: false,
    },
  });
}

// Restore soft deleted record
export async function restoreSoftDeleted(model: any, id: string) {
  return model.update({
    where: { id },
    data: {
      deletedAt: null,
      isActive: true,
    },
  });
}

// Search helper with full-text search
export async function searchRecords<T>(
  model: any,
  searchTerm: string,
  searchFields: string[],
  options?: PaginationOptions & { where?: any; orderBy?: any }
): Promise<PaginationResult<T>> {
  const searchConditions = searchFields.map((field) => ({
    [field]: {
      contains: searchTerm,
      mode: 'insensitive' as const,
    },
  }));

  const where = {
    AND: [
      options?.where || {},
      {
        OR: searchConditions,
      },
    ],
  };

  return paginate<T>(model, {
    ...options,
    page: options?.page || 1,
    pageSize: options?.pageSize || 10,
    where,
  });
}

export default prisma;
