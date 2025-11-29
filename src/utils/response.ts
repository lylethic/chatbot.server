import { Response } from 'express';

export function sendSuccess(
  res: Response,
  data: any = null,
  message = 'Thành công',
  message_en = 'Success',
  status = 200
) {
  // normalize lists to [] and single values to null if empty
  const outData = Array.isArray(data) ? data : data === undefined ? null : data;
  return res
    .status(status)
    .json({ httpStatus: status, message, message_en, data: outData });
}

export function sendCreated(
  res: Response,
  data: any = null,
  message = 'Tạo thành công',
  message_en = 'Created'
) {
  return sendSuccess(res, data, message, message_en, 201);
}

export function sendBadRequest(
  res: Response,
  data: any = null,
  message = 'Yêu cầu không hợp lệ',
  message_en = 'Bad request',
  status = 400
) {
  return res.status(status).json({
    httpStatus: status,
    message,
    message_en,
    data,
  });
}

export function sendForbidden(
  res: Response,
  data: any = null,
  message = 'Không có quyền',
  message_en = 'Forbidden',
  status = 403
) {
  return res.status(status).json({
    httpStatus: status,
    message,
    message_en,
    data,
  });
}

export function sendNotFound(
  res: Response,
  data: any = null,
  message = 'Không tìm thấy dữ liệu',
  message_en = 'Data not found',
  status = 404
) {
  return res.status(status).json({
    httpStatus: status,
    message,
    message_en,
    data,
  });
}

export function sendServerError(
  res: Response,
  message = 'Lỗi máy chủ',
  message_en = 'Internal server error',
  data: any = null
) {
  return res.status(500).json({ httpStatus: 500, message, message_en, data });
}

/**
 * Send paginated response (ResponseSchema format)
 */
export function sendPaginated(
  res: Response,
  collection: any[],
  message = 'Lấy dữ liệu thành công',
  message_en = 'Data retrieved successfully',
  status = 200,
  nextCursor: string | null = null,
  prevCursor: string | null = null
) {
  return res.status(status).json({
    httpStatus: status,
    message,
    message_en,
    data: {
      collection,
      nextCursor,
      prevCursor,
    },
  });
}
