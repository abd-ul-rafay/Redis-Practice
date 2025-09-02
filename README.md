# Redis Caching with Node.js and Express

This is a simple Node.js app that demonstrates how to use **Redis** as a caching layer for API requests.

## Features
- Fetches photos from [JSONPlaceholder](https://jsonplaceholder.typicode.com/photos)
- Caches responses in Redis with an expiration time
- Returns cached results on subsequent requests for faster response
