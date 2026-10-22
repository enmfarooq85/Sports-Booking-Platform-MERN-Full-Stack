export default class ApiResponse {
  constructor({ data, message, statusCode, success, pagination }) {
    this.data = data;
    this.message = message;
    this.statusCode = statusCode;
    this.success = success;

    if (pagination) {
      this.pagination = pagination;
    }
  }
}
