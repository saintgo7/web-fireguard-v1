/**
 * Validation Schemas
 * Zod schemas for API request validation
 */

import { z } from 'zod';

// Common schemas
export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
});

export const idSchema = z.object({
  id: z.string().uuid(),
});

// Auth schemas
export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().optional(),
  role: z.enum(['ADMIN', 'INSPECTOR', 'CUSTOMER']).default('CUSTOMER'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const verifyEmailSchema = z.object({
  token: z.string(),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string(),
});

// Company schemas
export const createCompanySchema = z.object({
  name: z.string().min(1, 'Company name is required'),
  businessNumber: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  website: z.string().url().optional().or(z.literal('')),
  description: z.string().optional(),
});

export const updateCompanySchema = createCompanySchema.partial();

// Customer schemas
export const createCustomerSchema = z.object({
  name: z.string().min(1, 'Customer name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  companyId: z.string().uuid().optional(),
  address: z.string().optional(),
  notes: z.string().optional(),
});

export const updateCustomerSchema = createCustomerSchema.partial();

// Building schemas
export const createBuildingSchema = z.object({
  name: z.string().min(1, 'Building name is required'),
  address: z.string().min(1, 'Address is required'),
  customerId: z.string().uuid('Invalid customer ID'),
  floors: z.number().int().positive().optional(),
  area: z.number().positive().optional(),
  buildingType: z.string().optional(),
  constructionYear: z.number().int().optional(),
  notes: z.string().optional(),
});

export const updateBuildingSchema = createBuildingSchema.partial();

// Facility schemas
export const createFacilitySchema = z.object({
  name: z.string().min(1, 'Facility name is required'),
  type: z.enum(['FIRE_EXTINGUISHER', 'SPRINKLER', 'FIRE_ALARM', 'EMERGENCY_EXIT', 'HYDRANT', 'OTHER']),
  buildingId: z.string().uuid('Invalid building ID'),
  location: z.string().optional(),
  manufacturer: z.string().optional(),
  model: z.string().optional(),
  serialNumber: z.string().optional(),
  installDate: z.string().datetime().optional(),
  lastInspectionDate: z.string().datetime().optional(),
  nextInspectionDate: z.string().datetime().optional(),
  status: z.enum(['NORMAL', 'WARNING', 'DEFECTIVE', 'REPLACED']).default('NORMAL'),
  notes: z.string().optional(),
});

export const updateFacilitySchema = createFacilitySchema.partial();

// Inspection schemas
export const createInspectionSchema = z.object({
  buildingId: z.string().uuid('Invalid building ID'),
  inspectorId: z.string().uuid('Invalid inspector ID'),
  scheduledDate: z.string().datetime('Invalid date format'),
  type: z.enum(['REGULAR', 'SPECIAL', 'FOLLOWUP', 'EMERGENCY']).default('REGULAR'),
  notes: z.string().optional(),
});

export const updateInspectionSchema = z.object({
  scheduledDate: z.string().datetime().optional(),
  completedDate: z.string().datetime().optional(),
  status: z.enum(['SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
  notes: z.string().optional(),
  findings: z.string().optional(),
});

export const createInspectionItemSchema = z.object({
  facilityId: z.string().uuid('Invalid facility ID'),
  checklistItemId: z.string().uuid('Invalid checklist item ID'),
  status: z.enum(['PASS', 'FAIL', 'NA']),
  notes: z.string().optional(),
  photoUrls: z.array(z.string().url()).optional(),
});

export const completeInspectionSchema = z.object({
  findings: z.string().optional(),
  recommendations: z.string().optional(),
});

// Report schemas
export const createReportSchema = z.object({
  inspectionId: z.string().uuid('Invalid inspection ID'),
  title: z.string().min(1, 'Report title is required'),
  type: z.enum(['INSPECTION', 'MAINTENANCE', 'INCIDENT']).default('INSPECTION'),
  content: z.string().optional(),
});

export const generateReportSchema = z.object({
  format: z.enum(['PDF', 'DOCX', 'HTML']).default('PDF'),
  includePhotos: z.boolean().default(true),
  includeRecommendations: z.boolean().default(true),
});

export const sendReportSchema = z.object({
  recipients: z.array(z.string().email()),
  subject: z.string().min(1, 'Subject is required'),
  message: z.string().optional(),
});

// Maintenance schemas
export const createMaintenanceSchema = z.object({
  facilityId: z.string().uuid('Invalid facility ID'),
  type: z.enum(['REPAIR', 'REPLACEMENT', 'UPGRADE', 'ROUTINE']),
  description: z.string().min(1, 'Description is required'),
  scheduledDate: z.string().datetime('Invalid date format'),
  assignedTo: z.string().uuid().optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).default('MEDIUM'),
  estimatedCost: z.number().positive().optional(),
  notes: z.string().optional(),
});

export const updateMaintenanceSchema = z.object({
  description: z.string().optional(),
  scheduledDate: z.string().datetime().optional(),
  completedDate: z.string().datetime().optional(),
  status: z.enum(['SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
  assignedTo: z.string().uuid().optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).optional(),
  actualCost: z.number().positive().optional(),
  notes: z.string().optional(),
});

// Quote schemas
export const createQuoteSchema = z.object({
  customerId: z.string().uuid('Invalid customer ID'),
  buildingId: z.string().uuid().optional(),
  title: z.string().min(1, 'Quote title is required'),
  description: z.string().optional(),
  items: z.array(z.object({
    description: z.string(),
    quantity: z.number().positive(),
    unitPrice: z.number().positive(),
    amount: z.number().positive(),
  })),
  subtotal: z.number().positive(),
  tax: z.number().positive().default(0),
  total: z.number().positive(),
  validUntil: z.string().datetime('Invalid date format'),
  notes: z.string().optional(),
});

export const updateQuoteSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  items: z.array(z.object({
    description: z.string(),
    quantity: z.number().positive(),
    unitPrice: z.number().positive(),
    amount: z.number().positive(),
  })).optional(),
  subtotal: z.number().positive().optional(),
  tax: z.number().positive().optional(),
  total: z.number().positive().optional(),
  validUntil: z.string().datetime().optional(),
  status: z.enum(['DRAFT', 'SENT', 'ACCEPTED', 'REJECTED', 'EXPIRED']).optional(),
  notes: z.string().optional(),
});

// Contract schemas
export const createContractSchema = z.object({
  quoteId: z.string().uuid().optional(),
  customerId: z.string().uuid('Invalid customer ID'),
  buildingId: z.string().uuid().optional(),
  title: z.string().min(1, 'Contract title is required'),
  description: z.string().optional(),
  startDate: z.string().datetime('Invalid start date'),
  endDate: z.string().datetime('Invalid end date'),
  amount: z.number().positive(),
  paymentTerms: z.string().optional(),
  terms: z.string().optional(),
});

export const updateContractSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  amount: z.number().positive().optional(),
  paymentTerms: z.string().optional(),
  terms: z.string().optional(),
  status: z.enum(['DRAFT', 'ACTIVE', 'EXPIRED', 'CANCELLED']).optional(),
});

// Blog schemas
export const createBlogPostSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Invalid slug format'),
  excerpt: z.string().optional(),
  content: z.string().min(1, 'Content is required'),
  coverImage: z.string().url().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  published: z.boolean().default(false),
});

export const updateBlogPostSchema = createBlogPostSchema.partial();

// File upload schema
export const uploadFileSchema = z.object({
  type: z.enum(['IMAGE', 'DOCUMENT', 'OTHER']).default('OTHER'),
  folder: z.string().optional(),
});
