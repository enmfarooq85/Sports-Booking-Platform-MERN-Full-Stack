import { rateLimit } from "express-rate-limit";

export const authLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 Minutes
  max: 10000000000, // Maximum 100 requests
  message: {
    data: null,
    message:
      "Too many requests from this IP, please try again after 5 minutes.",
    statusCode: 429,
    success: false,
  },
});

export const generalLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 10000000000, // Maximum 1000 requests
  message: {
    data: null,
    message:
      "Too many requests from these IPs. Please, try again after 5 minutes.",
    statusCode: 429,
    success: false,
  },
  skip: (req) => {
    return req.path.startsWith("/auth");
  },
});