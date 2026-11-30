import { API_BASE_URL } from '../config/api'

/**
 * Custom error class for API and network failures so callers can distinguish
 * HTTP status errors from network or parsing failures without exposing raw internals.
 */
export class ApiError extends Error {
  constructor(message, { status = null, data = null } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

/**
 * Sends an HTTP request using native fetch and returns parsed JSON data.
 * @param {string} endpoint
 * @param {object} [options]
 * @param {string} [options.method='GET']
 * @param {object} [options.body]
 * @param {Record<string, string>} [options.headers]
 * @param {AbortSignal} [options.signal]
 * @returns {Promise<any>}
 */
export async function apiRequest(endpoint, options = {}) {
  const { method = 'GET', body, headers = {}, signal } = options
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  const url = `${API_BASE_URL}${normalizedEndpoint}`

  const requestHeaders = { ...headers }
  const fetchOptions = {
    method,
    headers: requestHeaders,
    signal,
  }

  if (body !== undefined) {
    requestHeaders['Content-Type'] = 'application/json'
    fetchOptions.body = typeof body === 'string' ? body : JSON.stringify(body)
  }

  let response
  try {
    response = await fetch(url, fetchOptions)
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw error
    }
    throw new ApiError('Network request failed. Please check your connection.')
  }

  let parsedData = null
  const contentType = response.headers.get('content-type') || ''

  if (response.status !== 204) {
    const rawText = await response.text()
    if (rawText) {
      if (contentType.includes('application/json') || rawText.trim().startsWith('{') || rawText.trim().startsWith('[')) {
        try {
          parsedData = JSON.parse(rawText)
        } catch {
          throw new ApiError('Received an invalid JSON response from the server.', {
            status: response.status,
          })
        }
      } else {
        parsedData = rawText
      }
    }
  }

  if (!response.ok) {
    const serverMessage =
      parsedData && typeof parsedData === 'object' && typeof parsedData.message === 'string'
        ? parsedData.message
        : `Request failed with status ${response.status}.`

    throw new ApiError(serverMessage, {
      status: response.status,
      data: parsedData,
    })
  }

  return parsedData
}
