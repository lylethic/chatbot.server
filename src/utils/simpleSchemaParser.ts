import fs from 'fs';
import path from 'path';

// ============================================================
// ĐỊNH NGHĨA SCHEMAS CHO TẤT CẢ CÁC MODELS
// ============================================================

// ---------- ROLE SCHEMAS ----------
export const parseCreateRoleSchema = () => ({
  type: 'object',
  properties: {
    name: {
      type: 'string',
      minLength: 1,
      maxLength: 50,
      description: 'Tên vai trò (bắt buộc)',
    },
    description: {
      type: 'string',
      maxLength: 255,
      description: 'Mô tả vai trò',
    },
    isActive: {
      type: 'boolean',
      default: true,
      description: 'Trạng thái hoạt động',
    },
  },
  required: ['name'],
  additionalProperties: false,
});

export const parseUpdateRoleSchema = () => ({
  type: 'object',
  properties: {
    name: { type: 'string', maxLength: 50, description: 'Tên vai trò mới' },
    description: {
      type: 'string',
      maxLength: 255,
      description: 'Mô tả vai trò',
    },
    isActive: { type: 'boolean', description: 'Trạng thái hoạt động' },
  },
  additionalProperties: false,
});

// ---------- USER SCHEMAS ----------
export const parseCreateUserSchema = () => ({
  type: 'object',
  properties: {
    email: {
      type: 'string',
      format: 'email',
      description: 'Email người dùng (bắt buộc)',
    },
    username: {
      type: 'string',
      minLength: 3,
      maxLength: 100,
      description: 'Username (bắt buộc, ít nhất 3 ký tự)',
    },
    passwordHash: {
      type: 'string',
      minLength: 1,
      description: 'Password hash (bắt buộc)',
    },
    fullName: { type: 'string', maxLength: 255, description: 'Họ tên đầy đủ' },
    avatar: { type: 'string', maxLength: 500, description: 'URL avatar' },
    language: {
      type: 'string',
      maxLength: 10,
      default: 'vi-VN',
      description: 'Ngôn ngữ',
    },
    timezone: {
      type: 'string',
      maxLength: 50,
      default: 'Asia/Ho_Chi_Minh',
      description: 'Múi giờ',
    },
    isActive: {
      type: 'boolean',
      default: true,
      description: 'Trạng thái hoạt động',
    },
    roleId: { type: 'string', description: 'ID vai trò (UUID)' },
  },
  required: ['email', 'username', 'passwordHash'],
  additionalProperties: false,
});

export const parseUpdateUserSchema = () => ({
  type: 'object',
  properties: {
    email: { type: 'string', format: 'email', description: 'Email người dùng' },
    username: {
      type: 'string',
      minLength: 3,
      maxLength: 100,
      description: 'Username',
    },
    passwordHash: { type: 'string', description: 'Password hash' },
    fullName: { type: 'string', maxLength: 255, description: 'Họ tên đầy đủ' },
    avatar: { type: 'string', maxLength: 500, description: 'URL avatar' },
    language: { type: 'string', maxLength: 10, description: 'Ngôn ngữ' },
    timezone: { type: 'string', maxLength: 50, description: 'Múi giờ' },
    isActive: { type: 'boolean', description: 'Trạng thái hoạt động' },
    roleId: {
      type: 'string',
      nullable: true,
      description: 'ID vai trò (UUID)',
    },
  },
  additionalProperties: false,
});

// ---------- CONVERSATION SCHEMAS ----------
export const parseCreateConversationSchema = () => ({
  type: 'object',
  properties: {
    userId: { type: 'string', description: 'User ID (UUID, bắt buộc)' },
    sessionId: {
      type: 'string',
      maxLength: 100,
      description: 'Session ID (bắt buộc)',
    },
    userMessage: {
      type: 'string',
      minLength: 1,
      description: 'Tin nhắn người dùng (bắt buộc)',
    },
    aiResponse: {
      type: 'string',
      minLength: 1,
      description: 'Phản hồi AI (bắt buộc)',
    },
    inputType: {
      type: 'string',
      enum: ['text', 'voice'],
      default: 'text',
      description: 'Loại input',
    },
    audioFilePath: {
      type: 'string',
      maxLength: 500,
      description: 'Đường dẫn file audio',
    },
    intentName: { type: 'string', maxLength: 100, description: 'Tên intent' },
    confidence: {
      type: 'number',
      minimum: 0,
      maximum: 1,
      description: 'Độ tin cậy (0-1)',
    },
    entities: { type: 'object', description: 'Entities (JSON)' },
    actionsTaken: { type: 'object', description: 'Actions taken (JSON)' },
    language: {
      type: 'string',
      maxLength: 10,
      default: 'vi',
      description: 'Ngôn ngữ',
    },
    sentiment: { type: 'string', maxLength: 20, description: 'Sentiment' },
  },
  required: ['userId', 'sessionId', 'userMessage', 'aiResponse'],
  additionalProperties: false,
});

export const parseUpdateConversationSchema = () => ({
  type: 'object',
  properties: {
    sessionId: { type: 'string', maxLength: 100, description: 'Session ID' },
    userMessage: { type: 'string', description: 'Tin nhắn người dùng' },
    aiResponse: { type: 'string', description: 'Phản hồi AI' },
    inputType: {
      type: 'string',
      enum: ['text', 'voice'],
      description: 'Loại input',
    },
    audioFilePath: {
      type: 'string',
      maxLength: 500,
      description: 'Đường dẫn file audio',
    },
    intentName: { type: 'string', maxLength: 100, description: 'Tên intent' },
    confidence: {
      type: 'number',
      minimum: 0,
      maximum: 1,
      description: 'Độ tin cậy',
    },
    entities: { type: 'object', description: 'Entities (JSON)' },
    actionsTaken: { type: 'object', description: 'Actions taken (JSON)' },
    language: { type: 'string', maxLength: 10, description: 'Ngôn ngữ' },
    sentiment: { type: 'string', maxLength: 20, description: 'Sentiment' },
  },
  additionalProperties: false,
});

// ---------- EVENT SCHEMAS ----------
export const parseCreateEventSchema = () => ({
  type: 'object',
  properties: {
    userId: { type: 'string', description: 'User ID (UUID, bắt buộc)' },
    eventType: {
      type: 'string',
      maxLength: 50,
      description: 'Loại sự kiện (bắt buộc)',
    },
    title: {
      type: 'string',
      maxLength: 255,
      description: 'Tiêu đề sự kiện (bắt buộc)',
    },
    description: { type: 'string', description: 'Mô tả sự kiện' },
    startTime: {
      type: 'string',
      format: 'date-time',
      description: 'Thời gian bắt đầu (bắt buộc)',
    },
    endTime: {
      type: 'string',
      format: 'date-time',
      description: 'Thời gian kết thúc',
    },
    location: { type: 'string', maxLength: 500, description: 'Địa điểm' },
    isAllDay: {
      type: 'boolean',
      default: false,
      description: 'Sự kiện cả ngày',
    },
    recurrence: {
      type: 'string',
      maxLength: 100,
      description: 'Quy tắc lặp lại',
    },
    metadata: { type: 'object', description: 'Metadata (JSON)' },
    externalId: { type: 'string', maxLength: 255, description: 'ID external' },
    source: { type: 'string', maxLength: 50, description: 'Nguồn sự kiện' },
  },
  required: ['userId', 'eventType', 'title', 'startTime'],
  additionalProperties: false,
});

export const parseUpdateEventSchema = () => ({
  type: 'object',
  properties: {
    eventType: { type: 'string', maxLength: 50, description: 'Loại sự kiện' },
    title: { type: 'string', maxLength: 255, description: 'Tiêu đề sự kiện' },
    description: { type: 'string', description: 'Mô tả sự kiện' },
    startTime: {
      type: 'string',
      format: 'date-time',
      description: 'Thời gian bắt đầu',
    },
    endTime: {
      type: 'string',
      format: 'date-time',
      description: 'Thời gian kết thúc',
    },
    location: { type: 'string', maxLength: 500, description: 'Địa điểm' },
    isAllDay: { type: 'boolean', description: 'Sự kiện cả ngày' },
    recurrence: {
      type: 'string',
      maxLength: 100,
      description: 'Quy tắc lặp lại',
    },
    metadata: { type: 'object', description: 'Metadata (JSON)' },
  },
  additionalProperties: false,
});

// ---------- REMINDER SCHEMAS ----------
export const parseCreateReminderSchema = () => ({
  type: 'object',
  properties: {
    userId: { type: 'string', description: 'User ID (UUID, bắt buộc)' },
    title: {
      type: 'string',
      maxLength: 255,
      description: 'Tiêu đề nhắc nhở (bắt buộc)',
    },
    description: { type: 'string', description: 'Mô tả' },
    remindAt: {
      type: 'string',
      format: 'date-time',
      description: 'Thời gian nhắc (bắt buộc)',
    },
    repeatInterval: {
      type: 'string',
      maxLength: 50,
      description: 'Khoảng lặp (daily, weekly, monthly)',
    },
    priority: {
      type: 'string',
      enum: ['low', 'medium', 'high'],
      default: 'medium',
      description: 'Độ ưu tiên',
    },
    eventId: { type: 'string', description: 'ID sự kiện liên kết' },
    metadata: { type: 'object', description: 'Metadata (JSON)' },
  },
  required: ['userId', 'title', 'remindAt'],
  additionalProperties: false,
});

export const parseUpdateReminderSchema = () => ({
  type: 'object',
  properties: {
    title: { type: 'string', maxLength: 255, description: 'Tiêu đề nhắc nhở' },
    description: { type: 'string', description: 'Mô tả' },
    remindAt: {
      type: 'string',
      format: 'date-time',
      description: 'Thời gian nhắc',
    },
    repeatInterval: {
      type: 'string',
      maxLength: 50,
      description: 'Khoảng lặp',
    },
    priority: {
      type: 'string',
      enum: ['low', 'medium', 'high'],
      description: 'Độ ưu tiên',
    },
    status: {
      type: 'string',
      enum: ['pending', 'completed', 'cancelled'],
      description: 'Trạng thái',
    },
    metadata: { type: 'object', description: 'Metadata (JSON)' },
  },
  additionalProperties: false,
});

// ---------- NOTIFICATION SCHEMAS ----------
export const parseCreateNotificationSchema = () => ({
  type: 'object',
  properties: {
    userId: { type: 'string', description: 'User ID (UUID, bắt buộc)' },
    type: {
      type: 'string',
      maxLength: 50,
      description: 'Loại thông báo (bắt buộc)',
    },
    title: {
      type: 'string',
      maxLength: 255,
      description: 'Tiêu đề (bắt buộc)',
    },
    content: { type: 'string', description: 'Nội dung thông báo (bắt buộc)' },
    priority: {
      type: 'string',
      enum: ['low', 'medium', 'high'],
      default: 'medium',
      description: 'Độ ưu tiên',
    },
    metadata: { type: 'object', description: 'Metadata (JSON)' },
  },
  required: ['userId', 'type', 'title', 'content'],
  additionalProperties: false,
});

export const parseUpdateNotificationSchema = () => ({
  type: 'object',
  properties: {
    title: { type: 'string', maxLength: 255, description: 'Tiêu đề' },
    content: { type: 'string', description: 'Nội dung thông báo' },
    isRead: { type: 'boolean', description: 'Đã đọc' },
    metadata: { type: 'object', description: 'Metadata (JSON)' },
  },
  additionalProperties: false,
});

// ---------- KNOWLEDGE SCHEMAS ----------
export const parseCreateKnowledgeSchema = () => ({
  type: 'object',
  properties: {
    category: {
      type: 'string',
      maxLength: 100,
      description: 'Danh mục (bắt buộc)',
    },
    question: { type: 'string', description: 'Câu hỏi (bắt buộc)' },
    answer: { type: 'string', description: 'Câu trả lời (bắt buộc)' },
    keywords: {
      type: 'array',
      items: { type: 'string' },
      description: 'Từ khóa',
    },
    language: {
      type: 'string',
      maxLength: 10,
      default: 'vi',
      description: 'Ngôn ngữ',
    },
    priority: { type: 'integer', default: 0, description: 'Độ ưu tiên' },
    metadata: { type: 'object', description: 'Metadata (JSON)' },
  },
  required: ['category', 'question', 'answer'],
  additionalProperties: false,
});

export const parseUpdateKnowledgeSchema = () => ({
  type: 'object',
  properties: {
    category: { type: 'string', maxLength: 100, description: 'Danh mục' },
    question: { type: 'string', description: 'Câu hỏi' },
    answer: { type: 'string', description: 'Câu trả lời' },
    keywords: {
      type: 'array',
      items: { type: 'string' },
      description: 'Từ khóa',
    },
    language: { type: 'string', maxLength: 10, description: 'Ngôn ngữ' },
    priority: { type: 'integer', description: 'Độ ưu tiên' },
    isActive: { type: 'boolean', description: 'Trạng thái hoạt động' },
    metadata: { type: 'object', description: 'Metadata (JSON)' },
  },
  additionalProperties: false,
});

// ---------- AUTOMATION SCHEMAS ----------
export const parseCreateAutomationSchema = () => ({
  type: 'object',
  properties: {
    userId: { type: 'string', description: 'User ID (UUID, bắt buộc)' },
    name: {
      type: 'string',
      maxLength: 255,
      description: 'Tên automation (bắt buộc)',
    },
    description: { type: 'string', description: 'Mô tả' },
    triggerType: {
      type: 'string',
      maxLength: 50,
      description: 'Loại trigger (bắt buộc)',
    },
    triggerConfig: { type: 'object', description: 'Cấu hình trigger (JSON)' },
    actionType: {
      type: 'string',
      maxLength: 50,
      description: 'Loại action (bắt buộc)',
    },
    actionConfig: { type: 'object', description: 'Cấu hình action (JSON)' },
    isActive: {
      type: 'boolean',
      default: true,
      description: 'Trạng thái hoạt động',
    },
  },
  required: ['userId', 'name', 'triggerType', 'actionType'],
  additionalProperties: false,
});

export const parseUpdateAutomationSchema = () => ({
  type: 'object',
  properties: {
    name: { type: 'string', maxLength: 255, description: 'Tên automation' },
    description: { type: 'string', description: 'Mô tả' },
    triggerType: { type: 'string', maxLength: 50, description: 'Loại trigger' },
    triggerConfig: { type: 'object', description: 'Cấu hình trigger (JSON)' },
    actionType: { type: 'string', maxLength: 50, description: 'Loại action' },
    actionConfig: { type: 'object', description: 'Cấu hình action (JSON)' },
    isActive: { type: 'boolean', description: 'Trạng thái hoạt động' },
  },
  additionalProperties: false,
});

// ---------- AUTOMATION EXECUTION SCHEMAS ----------
export const parseCreateAutomationExecutionSchema = () => ({
  type: 'object',
  properties: {
    automationId: {
      type: 'string',
      description: 'Automation ID (UUID, bắt buộc)',
    },
    status: {
      type: 'string',
      enum: ['pending', 'running', 'success', 'failed'],
      default: 'pending',
      description: 'Trạng thái',
    },
    triggerData: { type: 'object', description: 'Dữ liệu trigger (JSON)' },
    resultData: { type: 'object', description: 'Dữ liệu kết quả (JSON)' },
    errorMessage: { type: 'string', description: 'Thông báo lỗi' },
  },
  required: ['automationId'],
  additionalProperties: false,
});

export const parseUpdateAutomationExecutionSchema = () => ({
  type: 'object',
  properties: {
    status: {
      type: 'string',
      enum: ['pending', 'running', 'success', 'failed'],
      description: 'Trạng thái',
    },
    resultData: { type: 'object', description: 'Dữ liệu kết quả (JSON)' },
    errorMessage: { type: 'string', description: 'Thông báo lỗi' },
    completedAt: {
      type: 'string',
      format: 'date-time',
      description: 'Thời gian hoàn thành',
    },
  },
  additionalProperties: false,
});

// ---------- APP INTEGRATION SCHEMAS ----------
export const parseCreateAppIntegrationSchema = () => ({
  type: 'object',
  properties: {
    userId: { type: 'string', description: 'User ID (UUID, bắt buộc)' },
    appName: {
      type: 'string',
      maxLength: 100,
      description: 'Tên ứng dụng (bắt buộc)',
    },
    appType: {
      type: 'string',
      maxLength: 50,
      description: 'Loại ứng dụng (bắt buộc)',
    },
    accessToken: { type: 'string', description: 'Access token' },
    refreshToken: { type: 'string', description: 'Refresh token' },
    tokenExpiresAt: {
      type: 'string',
      format: 'date-time',
      description: 'Thời gian hết hạn token',
    },
    config: { type: 'object', description: 'Cấu hình (JSON)' },
    isActive: {
      type: 'boolean',
      default: true,
      description: 'Trạng thái hoạt động',
    },
  },
  required: ['userId', 'appName', 'appType'],
  additionalProperties: false,
});

export const parseUpdateAppIntegrationSchema = () => ({
  type: 'object',
  properties: {
    appName: { type: 'string', maxLength: 100, description: 'Tên ứng dụng' },
    accessToken: { type: 'string', description: 'Access token' },
    refreshToken: { type: 'string', description: 'Refresh token' },
    tokenExpiresAt: {
      type: 'string',
      format: 'date-time',
      description: 'Thời gian hết hạn token',
    },
    config: { type: 'object', description: 'Cấu hình (JSON)' },
    isActive: { type: 'boolean', description: 'Trạng thái hoạt động' },
  },
  additionalProperties: false,
});

// ---------- USER CONTEXT SCHEMAS ----------
export const parseCreateUserContextSchema = () => ({
  type: 'object',
  properties: {
    userId: { type: 'string', description: 'User ID (UUID, bắt buộc)' },
    contextKey: {
      type: 'string',
      maxLength: 100,
      description: 'Khóa context (bắt buộc)',
    },
    contextValue: {
      type: 'object',
      description: 'Giá trị context (JSON, bắt buộc)',
    },
    expiresAt: {
      type: 'string',
      format: 'date-time',
      description: 'Thời gian hết hạn',
    },
  },
  required: ['userId', 'contextKey', 'contextValue'],
  additionalProperties: false,
});

export const parseUpdateUserContextSchema = () => ({
  type: 'object',
  properties: {
    contextValue: { type: 'object', description: 'Giá trị context (JSON)' },
    expiresAt: {
      type: 'string',
      format: 'date-time',
      description: 'Thời gian hết hạn',
    },
  },
  additionalProperties: false,
});

// ---------- USER PREFERENCE SCHEMAS ----------
export const parseCreateUserPreferenceSchema = () => ({
  type: 'object',
  properties: {
    userId: { type: 'string', description: 'User ID (UUID, bắt buộc)' },
    preferenceKey: {
      type: 'string',
      maxLength: 100,
      description: 'Khóa preference (bắt buộc)',
    },
    preferenceValue: {
      type: 'object',
      description: 'Giá trị preference (JSON, bắt buộc)',
    },
  },
  required: ['userId', 'preferenceKey', 'preferenceValue'],
  additionalProperties: false,
});

export const parseUpdateUserPreferenceSchema = () => ({
  type: 'object',
  properties: {
    preferenceValue: {
      type: 'object',
      description: 'Giá trị preference (JSON)',
    },
  },
  additionalProperties: false,
});

// ---------- ANALYTICS SCHEMAS ----------
export const parseCreateAnalyticsSchema = () => ({
  type: 'object',
  properties: {
    userId: { type: 'string', description: 'User ID (UUID)' },
    eventName: {
      type: 'string',
      maxLength: 100,
      description: 'Tên sự kiện (bắt buộc)',
    },
    eventCategory: {
      type: 'string',
      maxLength: 50,
      description: 'Danh mục sự kiện',
    },
    eventData: { type: 'object', description: 'Dữ liệu sự kiện (JSON)' },
    sessionId: { type: 'string', maxLength: 100, description: 'Session ID' },
    deviceInfo: { type: 'object', description: 'Thông tin thiết bị (JSON)' },
  },
  required: ['eventName'],
  additionalProperties: false,
});

export const parseUpdateAnalyticsSchema = () => ({
  type: 'object',
  properties: {
    eventData: { type: 'object', description: 'Dữ liệu sự kiện (JSON)' },
  },
  additionalProperties: false,
});

// ---------- SYSTEM LOG SCHEMAS ----------
export const parseCreateSystemLogSchema = () => ({
  type: 'object',
  properties: {
    level: {
      type: 'string',
      enum: ['debug', 'info', 'warn', 'error'],
      description: 'Mức độ log (bắt buộc)',
    },
    message: { type: 'string', description: 'Nội dung log (bắt buộc)' },
    source: { type: 'string', maxLength: 100, description: 'Nguồn log' },
    metadata: { type: 'object', description: 'Metadata (JSON)' },
    userId: { type: 'string', description: 'User ID liên quan' },
    requestId: { type: 'string', maxLength: 100, description: 'Request ID' },
  },
  required: ['level', 'message'],
  additionalProperties: false,
});

export const parseUpdateSystemLogSchema = () => ({
  type: 'object',
  properties: {
    metadata: { type: 'object', description: 'Metadata (JSON)' },
  },
  additionalProperties: false,
});

// ---------- AUTH SCHEMAS (Login/Register) ----------
export const parseCreateAuthSchema = () => ({
  type: 'object',
  properties: {
    email: { type: 'string', format: 'email', description: 'Email (bắt buộc)' },
    password: {
      type: 'string',
      minLength: 6,
      description: 'Mật khẩu (bắt buộc, ít nhất 6 ký tự)',
    },
    username: {
      type: 'string',
      minLength: 3,
      maxLength: 100,
      description: 'Username',
    },
    fullName: { type: 'string', maxLength: 255, description: 'Họ tên đầy đủ' },
  },
  required: ['email', 'password'],
  additionalProperties: false,
});

export const parseUpdateAuthSchema = () => ({
  type: 'object',
  properties: {
    password: { type: 'string', minLength: 6, description: 'Mật khẩu mới' },
  },
  additionalProperties: false,
});

// ============================================================
// SCHEMA MAPPING - Map controller name to schema functions
// ============================================================
export const schemaMap: Record<
  string,
  { create: () => any; update: () => any }
> = {
  Role: { create: parseCreateRoleSchema, update: parseUpdateRoleSchema },
  User: { create: parseCreateUserSchema, update: parseUpdateUserSchema },
  Conversation: {
    create: parseCreateConversationSchema,
    update: parseUpdateConversationSchema,
  },
  Event: { create: parseCreateEventSchema, update: parseUpdateEventSchema },
  Reminder: {
    create: parseCreateReminderSchema,
    update: parseUpdateReminderSchema,
  },
  Notification: {
    create: parseCreateNotificationSchema,
    update: parseUpdateNotificationSchema,
  },
  Knowledge: {
    create: parseCreateKnowledgeSchema,
    update: parseUpdateKnowledgeSchema,
  },
  Automation: {
    create: parseCreateAutomationSchema,
    update: parseUpdateAutomationSchema,
  },
  AutomationExecution: {
    create: parseCreateAutomationExecutionSchema,
    update: parseUpdateAutomationExecutionSchema,
  },
  AppIntegration: {
    create: parseCreateAppIntegrationSchema,
    update: parseUpdateAppIntegrationSchema,
  },
  UserContext: {
    create: parseCreateUserContextSchema,
    update: parseUpdateUserContextSchema,
  },
  UserPreference: {
    create: parseCreateUserPreferenceSchema,
    update: parseUpdateUserPreferenceSchema,
  },
  Analytics: {
    create: parseCreateAnalyticsSchema,
    update: parseUpdateAnalyticsSchema,
  },
  SystemLog: {
    create: parseCreateSystemLogSchema,
    update: parseUpdateSystemLogSchema,
  },
  Auth: { create: parseCreateAuthSchema, update: parseUpdateAuthSchema },
};

// Helper function để lấy schema theo resource name và action
export const getSchemaForResource = (
  resourceName: string,
  action: 'create' | 'update'
): any => {
  const mapping = schemaMap[resourceName];
  if (mapping) {
    return action === 'create' ? mapping.create() : mapping.update();
  }
  // Fallback for unknown resources
  return {
    type: 'object',
    description: `Schema for ${action}ing ${resourceName.toLowerCase()}`,
    properties: {},
  };
};
