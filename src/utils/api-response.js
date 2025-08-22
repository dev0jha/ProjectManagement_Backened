class ApiResponse {
  constructor(statusCode, data, success = true, message = "") {
    this.statusCode = statusCode;      // number, e.g. 200
    this.success = success;            // boolean
    this.message = message || null;   // string
    this.data = data || null;          // data object
  }
}

export {ApiResponse};
