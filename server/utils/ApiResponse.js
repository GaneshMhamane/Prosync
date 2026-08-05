class ApiResponse {
  constructor(
    statusCode = 200,
    message = "Success",
    data = null,
    pagination = null
  ) {
    this.success = statusCode >= 200 && statusCode < 300;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;

    if (pagination) {
      this.pagination = pagination;
    }

    this.timestamp = new Date().toISOString();
  }

  static success(message = "Success", data = null, pagination = null) {
    return new ApiResponse(
      200,
      message,
      data,
      pagination
    );
  }

  static created(message = "Created successfully", data = null) {
    return new ApiResponse(
      201,
      message,
      data
    );
  }

  static noContent(message = "No Content") {
    return new ApiResponse(
      204,
      message,
      null
    );
  }
}

module.exports = ApiResponse;