import type { StatusCode, CategoryInfo } from '../types';

export const categories: CategoryInfo[] = [
  { key: 'all', label: 'All', color: '#94a3b8', bgColor: 'rgba(148, 163, 184, 0.15)' },
  { key: '1xx', label: '1xx — Informational', color: '#3b82f6', bgColor: 'rgba(59, 130, 246, 0.15)' },
  { key: '2xx', label: '2xx — Successful', color: '#22c55e', bgColor: 'rgba(34, 197, 94, 0.15)' },
  { key: '3xx', label: '3xx — Redirection', color: '#f59e0b', bgColor: 'rgba(245, 158, 11, 0.15)' },
  { key: '4xx', label: '4xx — Client Error', color: '#ef4444', bgColor: 'rgba(239, 68, 68, 0.15)' },
  { key: '5xx', label: '5xx — Server Error', color: '#a855f7', bgColor: 'rgba(168, 85, 247, 0.15)' },
];

export const statusCodes: StatusCode[] = [
  // 1xx Informational
  {
    code: 100,
    name: 'Continue',
    shortDescription: 'The server has received the request headers and the client should proceed to send the request body.',
    category: '1xx',
    detailedDescription:
      'The HTTP 100 Continue informational status response code indicates that everything so far is OK and that the client should continue with the request or ignore it if it is already finished. This is part of the HTTP/1.1 protocol mechanism to allow clients to avoid sending large payloads when the server has already determined the request will be rejected.',
    realWorldExample:
      'A client sends a POST request with a large JSON payload. The client first sends a request with an Expect: 100-continue header. The server responds with 100 Continue, and then the client sends the actual payload.',
    requestExample: `POST /api/upload HTTP/1.1
Host: example.com
Content-Type: application/json
Content-Length: 1024
Expect: 100-continue`,
    responseExample: `HTTP/1.1 100 Continue

HTTP/1.1 201 Created
Content-Type: application/json

{"status": "uploaded"}`,
    color: '#3b82f6',
    bgColor: 'rgba(59, 130, 246, 0.1)',
  },
  {
    code: 101,
    name: 'Switching Protocols',
    shortDescription: 'The server agrees to switch protocols as requested by the client.',
    category: '1xx',
    detailedDescription:
      'The HTTP 101 Switching Protocols response code indicates that the server understands and is willing to comply with the client\'s request to switch protocols. The server will include an Upgrade header to specify the protocol being switched to. This is commonly used for WebSocket connections.',
    realWorldExample:
      'When establishing a WebSocket connection, the client sends an Upgrade request. The server responds with 101 Switching Protocols, and the connection is upgraded from HTTP to WebSocket protocol.',
    requestExample: `GET /chat HTTP/1.1
Host: example.com
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Sec-WebSocket-Version: 13`,
    responseExample: `HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=`,
    color: '#3b82f6',
    bgColor: 'rgba(59, 130, 246, 0.1)',
  },

  // 2xx Successful
  {
    code: 200,
    name: 'OK',
    shortDescription: 'The request has succeeded. The meaning of the success depends on the HTTP method.',
    category: '2xx',
    detailedDescription:
      'The HTTP 200 OK success status response code indicates that the request has succeeded. A 200 response is cacheable by default. The meaning of a success depends on the HTTP method: GET (resource fetched), POST (resource created), PUT (resource updated), or DELETE (resource deleted).',
    realWorldExample:
      'A user visits their profile page. The browser sends a GET request to /api/user/profile, and the server responds with 200 OK along with the user data in JSON format.',
    requestExample: `GET /api/user/profile HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...`,
    responseExample: `HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": 12345,
  "name": "Alex Johnson",
  "email": "alex@example.com",
  "createdAt": "2025-01-15T10:30:00Z"
}`,
    color: '#22c55e',
    bgColor: 'rgba(34, 197, 94, 0.1)',
  },
  {
    code: 201,
    name: 'Created',
    shortDescription: 'The request has been fulfilled and a new resource has been created.',
    category: '2xx',
    detailedDescription:
      'The HTTP 201 Created success status response code indicates that the request has been fulfilled and has resulted in one or more new resources being created. The primary resource created is identified by either a Location header or the request URL. This is typically sent in response to POST requests.',
    realWorldExample:
      'A user signs up for a new account. The registration form sends a POST request, and the server creates the user account, responding with 201 Created and the new user profile.',
    requestExample: `POST /api/users HTTP/1.1
Host: api.example.com
Content-Type: application/json

{
  "name": "Sarah Chen",
  "email": "sarah@example.com",
  "password": "securePassword123!"
}`,
    responseExample: `HTTP/1.1 201 Created
Location: /api/users/12346
Content-Type: application/json

{
  "id": 12346,
  "name": "Sarah Chen",
  "email": "sarah@example.com",
  "createdAt": "2025-06-25T14:22:00Z"
}`,
    color: '#22c55e',
    bgColor: 'rgba(34, 197, 94, 0.1)',
  },
  {
    code: 202,
    name: 'Accepted',
    shortDescription: 'The request has been accepted for processing, but the processing has not been completed.',
    category: '2xx',
    detailedDescription:
      'The HTTP 202 Accepted response status code indicates that the request has been accepted for processing, but the processing has not yet been completed. The request may or may not eventually be acted upon. This is useful for asynchronous operations where the server processes the request in the background.',
    realWorldExample:
      'A user uploads a large video file for transcoding. The server accepts the request immediately and returns 202 Accepted, then processes the video asynchronously. The client can poll a status endpoint to check progress.',
    requestExample: `POST /api/videos/transcode HTTP/1.1
Host: api.example.com
Content-Type: application/json

{
  "videoId": "vid_78901",
  "format": "mp4",
  "resolution": "1080p"
}`,
    responseExample: `HTTP/1.1 202 Accepted
Content-Type: application/json
Retry-After: 120

{
  "jobId": "job_456",
  "status": "processing",
  "estimatedCompletion": "2025-06-25T14:30:00Z"
}`,
    color: '#22c55e',
    bgColor: 'rgba(34, 197, 94, 0.1)',
  },
  {
    code: 204,
    name: 'No Content',
    shortDescription: 'The server successfully processed the request but is not returning any content.',
    category: '2xx',
    detailedDescription:
      'The HTTP 204 No Content success status response code indicates that the server has successfully fulfilled the request and that there is no additional content to send in the response payload body. 204 is commonly used for DELETE operations or when updating resources without needing a response body.',
    realWorldExample:
      'A user deletes a comment on a blog post. The API processes the deletion successfully and returns 204 No Content, indicating the deletion was completed without any additional information.',
    requestExample: `DELETE /api/comments/56789 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...`,
    responseExample: `HTTP/1.1 204 No Content
Cache-Control: no-store`,
    color: '#22c55e',
    bgColor: 'rgba(34, 197, 94, 0.1)',
  },

  // 3xx Redirection
  {
    code: 301,
    name: 'Moved Permanently',
    shortDescription: 'The requested resource has been permanently moved to a new URL.',
    category: '3xx',
    detailedDescription:
      'The HTTP 301 Moved Permanently redirect status response code indicates that the requested resource has been permanently moved to the URL given by the Location header. Browsers will automatically redirect to the new URL, and search engines update their links to the new resource. This is critical for website migrations and SEO.',
    realWorldExample:
      'A company rebrands from old-domain.com to new-domain.com. All requests to old URLs receive a 301 redirect to the corresponding new URLs. A user visiting https://old-domain.com/about gets redirected to https://new-domain.com/about.',
    requestExample: `GET /about HTTP/1.1
Host: old-domain.com`,
    responseExample: `HTTP/1.1 301 Moved Permanently
Location: https://new-domain.com/about
Cache-Control: max-age=3600`,
    color: '#f59e0b',
    bgColor: 'rgba(245, 158, 11, 0.1)',
  },
  {
    code: 302,
    name: 'Found',
    shortDescription: 'The requested resource has been temporarily moved to a different URL.',
    category: '3xx',
    detailedDescription:
      'The HTTP 302 Found redirect status response code indicates that the requested resource has been temporarily moved to the URL given by the Location header. Unlike 301, this redirect is temporary and the original URL should continue to be used for future requests. It\'s commonly used for temporary redirects like login flows.',
    realWorldExample:
      'A user who is not logged in tries to access their dashboard. The server temporarily redirects them to the login page using 302 Found. After login, the user is redirected back to the dashboard.',
    requestExample: `GET /dashboard HTTP/1.1
Host: app.example.com
Cookie: session=abc123`,
    responseExample: `HTTP/1.1 302 Found
Location: /login?redirect=/dashboard
Cache-Control: no-cache`,
    color: '#f59e0b',
    bgColor: 'rgba(245, 158, 11, 0.1)',
  },
  {
    code: 304,
    name: 'Not Modified',
    shortDescription: 'Indicates that the resource has not been modified since the last request.',
    category: '3xx',
    detailedDescription:
      'The HTTP 304 Not Modified response status code indicates that the resource has not been modified since the version specified by the request headers If-Modified-Since or If-None-Match. This allows the client to use its cached version, saving bandwidth and improving performance. The response must not contain a body.',
    realWorldExample:
      'A browser requests a CSS file that was previously cached. The server checks the ETag or Last-Modified header and responds with 304 Not Modified, allowing the browser to use the cached version. This significantly reduces page load times for returning visitors.',
    requestExample: `GET /styles/main.css HTTP/1.1
Host: cdn.example.com
If-Modified-Since: Tue, 24 Jun 2025 10:00:00 GMT
If-None-Match: "abc123"`,
    responseExample: `HTTP/1.1 304 Not Modified
Cache-Control: max-age=86400
ETag: "abc123"`,
    color: '#f59e0b',
    bgColor: 'rgba(245, 158, 11, 0.1)',
  },

  // 4xx Client Error
  {
    code: 400,
    name: 'Bad Request',
    shortDescription: 'The server cannot process the request due to an error on the client\'s side.',
    category: '4xx',
    detailedDescription:
      'The HTTP 400 Bad Request response status code indicates that the server cannot or will not process the request due to something that is perceived to be a client error. Common causes include malformed request syntax, invalid request message framing, or deceptive request routing. The response should include an error message explaining the problem.',
    realWorldExample:
      'A user submits a form with an invalid email address format. The API validates the input and returns 400 Bad Request with details about which field is invalid and what the correct format should be.',
    requestExample: `POST /api/register HTTP/1.1
Host: api.example.com
Content-Type: application/json

{
  "email": "not-an-email",
  "password": "123"
}`,
    responseExample: `HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": "Validation Error",
  "message": "The request contains invalid fields",
  "details": [
    { "field": "email", "message": "Must be a valid email address" },
    { "field": "password", "message": "Must be at least 8 characters" }
  ]
}`,
    color: '#ef4444',
    bgColor: 'rgba(239, 68, 68, 0.1)',
  },
  {
    code: 401,
    name: 'Unauthorized',
    shortDescription: 'Authentication is required and has failed or not been provided.',
    category: '4xx',
    detailedDescription:
      'The HTTP 401 Unauthorized response status code indicates that the request has not been applied because it lacks valid authentication credentials for the target resource. The server must send a WWW-Authenticate header field containing at least one challenge applicable to the target resource. Note that the name is misleading — it\'s about missing or invalid authentication, not authorization.',
    realWorldExample:
      'A developer tries to access a protected API endpoint without providing an API key. The server responds with 401 Unauthorized, and the response includes a WWW-Authenticate header indicating the expected authentication method.',
    requestExample: `GET /api/admin/users HTTP/1.1
Host: api.example.com`,
    responseExample: `HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer realm="api.example.com"
Content-Type: application/json

{
  "error": "Unauthorized",
  "message": "Authentication credentials are missing or invalid"
}`,
    color: '#ef4444',
    bgColor: 'rgba(239, 68, 68, 0.1)',
  },
  {
    code: 403,
    name: 'Forbidden',
    shortDescription: 'The client does not have permission to access the requested resource.',
    category: '4xx',
    detailedDescription:
      'The HTTP 403 Forbidden response status code indicates that the server understood the request but refuses to authorize it. Unlike 401, the client\'s identity is known to the server, but the client does not have the necessary permissions. The server may want to hide the existence of the resource by responding with 404 instead in some cases.',
    realWorldExample:
      'A regular user tries to access an admin panel at /admin. They are authenticated (logged in), but their role does not have admin privileges. The server returns 403 Forbidden with a message indicating insufficient permissions.',
    requestExample: `GET /api/admin/settings HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...`,
    responseExample: `HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "error": "Forbidden",
  "message": "You do not have permission to access this resource",
  "requiredRole": "admin",
  "yourRole": "user"
}`,
    color: '#ef4444',
    bgColor: 'rgba(239, 68, 68, 0.1)',
  },
  {
    code: 404,
    name: 'Not Found',
    shortDescription: 'The server cannot find the requested resource.',
    category: '4xx',
    detailedDescription:
      'The HTTP 404 Not Found response status code indicates that the server cannot find the requested resource. Links that lead to a 404 page are often called broken or dead links. 404 does not indicate whether the resource is temporarily or permanently missing. In APIs, 404 is also used when the endpoint is valid but the specific resource ID does not exist.',
    realWorldExample:
      'A user clicks on a product link that has been removed from the website. The server returns a 404 Not Found page. A well-designed 404 page often includes helpful navigation, a search bar, or suggestions for similar content.',
    requestExample: `GET /api/products/old-product-slug HTTP/1.1
Host: api.example.com`,
    responseExample: `HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": "Not Found",
  "message": "The requested product was not found or may have been removed",
  "suggestions": [
    "/api/products/popular",
    "/api/products/search?q="
  ]
}`,
    color: '#ef4444',
    bgColor: 'rgba(239, 68, 68, 0.1)',
  },
  {
    code: 405,
    name: 'Method Not Allowed',
    shortDescription: 'The HTTP method used is not allowed for the requested resource.',
    category: '4xx',
    detailedDescription:
      'The HTTP 405 Method Not Allowed response status code indicates that the method specified in the request is not allowed for the resource identified by the request URI. The response must include an Allow header containing the list of methods supported by the resource. This is common when sending a POST request to an endpoint that only accepts GET requests.',
    realWorldExample:
      'A developer mistakenly sends a DELETE request to an API endpoint that only supports GET and POST. The server responds with 405 Method Not Allowed and the Allow header lists the permitted methods.',
    requestExample: `DELETE /api/articles/123 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...`,
    responseExample: `HTTP/1.1 405 Method Not Allowed
Allow: GET, POST, PATCH
Content-Type: application/json

{
  "error": "Method Not Allowed",
  "message": "DELETE is not supported for this endpoint",
  "allowedMethods": ["GET", "POST", "PATCH"]
}`,
    color: '#ef4444',
    bgColor: 'rgba(239, 68, 68, 0.1)',
  },
  {
    code: 408,
    name: 'Request Timeout',
    shortDescription: 'The server timed out waiting for the request from the client.',
    category: '4xx',
    detailedDescription:
      'The HTTP 408 Request Timeout response status code indicates that the server did not receive a complete request from the client within the server\'s configured timeout period. The client may simply retry the request at a later time. This is different from a network timeout — the server is explicitly telling the client it waited too long.',
    realWorldExample:
      'A client with a slow internet connection tries to upload a large file. The server\'s timeout threshold is exceeded while waiting for all the data. The server closes the connection with a 408 Request Timeout, and the client must retry the upload.',
    requestExample: `POST /api/upload HTTP/1.1
Host: api.example.com
Content-Type: multipart/form-data
Content-Length: 50000000

[Data stream starts but is too slow...]`,
    responseExample: `HTTP/1.1 408 Request Timeout
Content-Type: application/json
Connection: close

{
  "error": "Request Timeout",
  "message": "The server timed out while waiting for the request",
  "timeoutSeconds": 30
}`,
    color: '#ef4444',
    bgColor: 'rgba(239, 68, 68, 0.1)',
  },
  {
    code: 429,
    name: 'Too Many Requests',
    shortDescription: 'The user has sent too many requests in a given amount of time.',
    category: '4xx',
    detailedDescription:
      'The HTTP 429 Too Many Requests response status code indicates that the user has sent too many requests in a given amount of time. This is used for rate limiting. The response should include a Retry-After header indicating how long the client should wait before making a new request. This protects APIs from abuse and ensures fair usage.',
    realWorldExample:
      'A developer is testing an API and accidentally creates an infinite loop that calls the API thousands of times per second. After exceeding the rate limit, subsequent requests receive a 429 Too Many Requests with a Retry-After of 60 seconds.',
    requestExample: `GET /api/data HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

[Sent 100 times in 1 second]`,
    responseExample: `HTTP/1.1 429 Too Many Requests
Retry-After: 60
Content-Type: application/json

{
  "error": "Rate Limit Exceeded",
  "message": "Too many requests. Please try again later.",
  "retryAfterSeconds": 60,
  "limit": 100,
  "window": "1 minute"
}`,
    color: '#ef4444',
    bgColor: 'rgba(239, 68, 68, 0.1)',
  },

  // 5xx Server Error
  {
    code: 500,
    name: 'Internal Server Error',
    shortDescription: 'The server encountered an unexpected condition that prevented it from fulfilling the request.',
    category: '5xx',
    detailedDescription:
      'The HTTP 500 Internal Server Error response status code indicates that the server encountered an unexpected condition that prevented it from fulfilling the request. This is a generic "catch-all" error response for server-side problems. The server should not include internal error details in production, but may include a unique error ID for debugging.',
    realWorldExample:
      'A database connection fails unexpectedly while processing a user request. The server catches the exception and returns 500 Internal Server Error. The server logs the full stack trace internally and returns a user-friendly error message with an error reference ID.',
    requestExample: `GET /api/orders/recent HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...`,
    responseExample: `HTTP/1.1 500 Internal Server Error
Content-Type: application/json

{
  "error": "Internal Server Error",
  "message": "Something went wrong on our end. Please try again later.",
  "errorId": "ERR-20250625-ABCDEF"
}`,
    color: '#a855f7',
    bgColor: 'rgba(168, 85, 247, 0.1)',
  },
  {
    code: 501,
    name: 'Not Implemented',
    shortDescription: 'The server does not support the functionality required to fulfill the request.',
    category: '5xx',
    detailedDescription:
      'The HTTP 501 Not Implemented response status code indicates that the server does not support the functionality required to fulfill the request. This is the appropriate response when the server does not recognize the request method and is incapable of supporting it for any resource. Unlike 405, 501 means the server does not understand the method at all.',
    realWorldExample:
      'A client sends a request using the experimental PATCH method to an old server that only supports GET and POST methods. The server responds with 501 Not Implemented as it doesn\'t understand or support the PATCH method.',
    requestExample: `PURGE /api/cache HTTP/1.1
Host: cdn.example.com`,
    responseExample: `HTTP/1.1 501 Not Implemented
Content-Type: application/json

{
  "error": "Not Implemented",
  "message": "The PURGE method is not supported by this server"
}`,
    color: '#a855f7',
    bgColor: 'rgba(168, 85, 247, 0.1)',
  },
  {
    code: 502,
    name: 'Bad Gateway',
    shortDescription: 'The server received an invalid response from an upstream server.',
    category: '5xx',
    detailedDescription:
      'The HTTP 502 Bad Gateway response status code indicates that the server, while acting as a gateway or proxy, received an invalid response from an upstream server it accessed to fulfill the request. This often occurs when a load balancer or reverse proxy cannot connect to the backend application server.',
    realWorldExample:
      'A user visits a website that uses a reverse proxy (like Nginx) in front of an application server. The application server crashes or becomes unresponsive, causing the proxy to return 502 Bad Gateway to the user.',
    requestExample: `GET / HTTP/1.1
Host: www.example.com`,
    responseExample: `HTTP/1.1 502 Bad Gateway
Content-Type: text/html

<html>
<body>
  <h1>502 Bad Gateway</h1>
  <p>The server encountered a temporary error and could not complete your request.</p>
  <p>Please try again in 30 seconds.</p>
</body>
</html>`,
    color: '#a855f7',
    bgColor: 'rgba(168, 85, 247, 0.1)',
  },
  {
    code: 503,
    name: 'Service Unavailable',
    shortDescription: 'The server is temporarily unable to handle the request due to maintenance or overload.',
    category: '5xx',
    detailedDescription:
      'The HTTP 503 Service Unavailable response status code indicates that the server is currently unable to handle the request due to a temporary overload or scheduled maintenance. The server may include a Retry-After header suggesting when the service might become available again. This is common during deployments, traffic spikes, or maintenance windows.',
    realWorldExample:
      'An e-commerce website is undergoing scheduled maintenance from 2:00 AM to 3:00 AM. Users visiting during this time receive a 503 Service Unavailable with an estimated return time and a friendly maintenance page.',
    requestExample: `GET /api/checkout HTTP/1.1
Host: shop.example.com
Content-Type: application/json`,
    responseExample: `HTTP/1.1 503 Service Unavailable
Retry-After: 3600
Content-Type: application/json

{
  "error": "Service Unavailable",
  "message": "The service is temporarily unavailable due to scheduled maintenance",
  "maintenanceWindow": {
    "start": "2025-06-25T02:00:00Z",
    "end": "2025-06-25T03:00:00Z"
  }
}`,
    color: '#a855f7',
    bgColor: 'rgba(168, 85, 247, 0.1)',
  },
  {
    code: 504,
    name: 'Gateway Timeout',
    shortDescription: 'The server did not receive a timely response from an upstream server.',
    category: '5xx',
    detailedDescription:
      'The HTTP 504 Gateway Timeout response status code indicates that the server, while acting as a gateway or proxy, did not receive a timely response from an upstream server it needed to access to complete the request. This is similar to 502 but specifically indicates a timeout rather than an invalid response.',
    realWorldExample:
      'A microservice architecture where an API gateway forwards requests to a backend service. The backend service is slow due to a database query taking too long. After the timeout threshold (e.g., 30 seconds), the gateway returns 504 Gateway Timeout.',
    requestExample: `GET /api/reports/analytics HTTP/1.1
Host: gateway.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...`,
    responseExample: `HTTP/1.1 504 Gateway Timeout
Content-Type: application/json

{
  "error": "Gateway Timeout",
  "message": "The upstream server did not respond in time",
  "timeoutSeconds": 30,
  "upstreamService": "analytics-service"
}`,
    color: '#a855f7',
    bgColor: 'rgba(168, 85, 247, 0.1)',
  },
];
