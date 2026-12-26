import { ApiError } from "./http";

export function isAbortError(e: unknown): boolean {
  return e instanceof Error && e.name === "AbortError";
}

export function toMessage(e: unknown): string {
  if (e instanceof ApiError) {
    if (e.status === 404) return "Không tìm thấy dữ liệu (404).";
    if (e.status >= 500) {
      return `Máy chủ đang bận (${e.status}). Vui lòng thử lại sau.`;
    }
    return `Yêu cầu không hợp lệ (${e.status}).`;
  }
  if (e instanceof TypeError) {
    return "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.";
  }
  return "Đã có lỗi xảy ra. Vui lòng thử lại.";
}
