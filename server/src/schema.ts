import { z } from 'zod';

// Product categories enum
export const productCategorySchema = z.enum(['motorcycle', 'mobile_phone', 'laptop']);
export type ProductCategory = z.infer<typeof productCategorySchema>;

// Product schema with proper numeric handling
export const productSchema = z.object({
  id: z.number(),
  name: z.string(),
  original_price: z.number().positive(), // Stored as numeric in DB, but we use number in TS
  category: productCategorySchema,
  created_at: z.coerce.date(), // Automatically converts string timestamps to Date objects
  updated_at: z.coerce.date()
});

export type Product = z.infer<typeof productSchema>;

// Input schema for creating products
export const createProductInputSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  original_price: z.number().positive("Original price must be positive"),
  category: productCategorySchema
});

export type CreateProductInput = z.infer<typeof createProductInputSchema>;

// Input schema for updating products
export const updateProductInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1, "Product name is required").optional(),
  original_price: z.number().positive("Original price must be positive").optional(),
  category: productCategorySchema.optional()
});

export type UpdateProductInput = z.infer<typeof updateProductInputSchema>;

// Installment calculation schema
export const installmentCalculationInputSchema = z.object({
  product_id: z.number(),
  down_payment: z.number().nonnegative("Down payment cannot be negative"),
  tenor_months: z.number().int().positive("Tenor must be a positive integer"),
  interest_rate: z.number().nonnegative("Interest rate cannot be negative")
});

export type InstallmentCalculationInput = z.infer<typeof installmentCalculationInputSchema>;

// Installment calculation result schema
export const installmentCalculationResultSchema = z.object({
  product: productSchema,
  down_payment: z.number(),
  loan_amount: z.number(),
  tenor_months: z.number().int(),
  interest_rate: z.number(),
  monthly_installment: z.number(),
  total_payment: z.number(),
  total_interest: z.number()
});

export type InstallmentCalculationResult = z.infer<typeof installmentCalculationResultSchema>;

// Delete product input schema
export const deleteProductInputSchema = z.object({
  id: z.number()
});

export type DeleteProductInput = z.infer<typeof deleteProductInputSchema>;

// Get product by ID input schema
export const getProductByIdInputSchema = z.object({
  id: z.number()
});

export type GetProductByIdInput = z.infer<typeof getProductByIdInputSchema>;