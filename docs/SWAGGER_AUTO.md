# Auto-Generated OpenAPI Documentation

Dự án này hỗ trợ hai cách tạo OpenAPI documentation:

## 1. Auto-Generated Documentation (Khuyến nghị)

### Sử dụng zod-to-openapi

```bash
# Generate OpenAPI spec từ Zod schemas
npm run openapi:generate

# Chạy dev server với auto-generated docs
npm run dev:with-docs
```

Thiết lập trong `.env`:

```
USE_AUTO_SWAGGER=true
```

**Ưu điểm:**

- Tự động sync với Zod schemas
- Không cần viết comment thủ công
- Type-safe và consistent
- Tự động validation

**Cách thêm endpoint mới:**

1. Tạo Zod schema với OpenAPI metadata:

```typescript
import { extendZodWithOpenApi } from 'zod-to-openapi';
extendZodWithOpenApi(z);

const MySchema = z
  .object({
    name: z.string().openapi({
      description: 'User name',
      example: 'John Doe',
    }),
  })
  .openapi({
    title: 'MyObject',
    description: 'My object schema',
  });
```

2. Register path trong config:

```typescript
registry.registerPath({
  method: 'post',
  path: '/api/my-endpoint',
  description: 'My endpoint description',
  // ...
});
```

### Sử dụng express-zod-api

```typescript
import { createEndpoint } from '../utils/endpoints';

export const myEndpoint = createEndpoint({
  method: 'post',
  input: MyInputSchema,
  output: MyOutputSchema,
  handler: async ({ input }) => {
    // Logic here
    return result;
  },
});
```

## 2. Manual Documentation (Hiện tại)

Thiết lập trong `.env`:

```
USE_AUTO_SWAGGER=false
```

Sử dụng JSDoc comments:

```typescript
/**
 * @openapi
 * /api/endpoint:
 *   post:
 *     summary: Create something
 *     tags:
 *       - MyTag
 *     # ...
 */
```

## So sánh

| Tính năng      | Auto-Generated | Manual               |
| -------------- | -------------- | -------------------- |
| Maintenance    | ✅ Tự động     | ❌ Thủ công          |
| Type Safety    | ✅ Đầy đủ      | ❌ Có thể sai lệch   |
| Validation     | ✅ Tự động     | ❌ Phải tự implement |
| Learning Curve | ⚠️ Trung bình  | ✅ Dễ                |
| Flexibility    | ⚠️ Hạn chế     | ✅ Cao               |

## Khuyến nghị

1. **Dự án mới**: Sử dụng auto-generated với zod-to-openapi
2. **Dự án hiện tại**: Chuyển dần sang auto-generated
3. **API phức tạp**: Có thể kết hợp cả hai
