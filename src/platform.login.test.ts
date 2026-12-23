import type { Logging } from 'homebridge'

import { describe, expect, it, vi } from 'vitest'

import { MeaterPlatform } from './platform.js'

/**
 * A rejected login has no `data` in its body. The token was read from it before
 * the result was checked, so a wrong password was logged as "Cannot read
 * properties of undefined" instead of a failed login.
 */
function makeHost(replies: { body: any, statusCode: number }[]) {
  const log = vi.fn() as unknown as Logging
  log.info = vi.fn()
  log.warn = vi.fn()
  log.error = vi.fn()
  log.debug = vi.fn()

  const host: any = Object.create(MeaterPlatform.prototype)
  host.log = log
  host.platformLogging = 'standard'
  host.config = {
    platform: 'Meater',
    credentials: { email: 'someone@example.com', password: 'not-a-real-password' },
  }
  host.requestJson = vi.fn()
  replies.forEach(reply => host.requestJson.mockResolvedValueOnce(reply))
  host.configureDevices = vi.fn()

  const errors = () => vi.mocked(log.error).mock.calls.map(call => String(call[0]))
  return { host, errors }
}

describe('logging in to meater cloud', () => {
  it('says the login failed when the password is wrong', async () => {
    const { host, errors } = makeHost([
      {
        statusCode: 401,
        body: { status: 'Unauthorized', statusCode: 401 },
      },
    ])

    await host.discoverDevices()

    expect(errors()).toContain('Failed to authenticate with Meater API')
    expect(errors()).toContain('Unauthorized, statusCode: 401')
    expect(errors().join(' ')).not.toContain('Cannot read properties')
    expect(host.config.credentials.token).toBeUndefined()
  })

  it('still keeps the token and finds devices after a good login', async () => {
    const { host, errors } = makeHost([
      {
        statusCode: 200,
        body: {
          statusCode: 200,
          data: { token: 'test-token' },
        },
      },
      {
        statusCode: 200,
        body: {
          statusCode: 200,
          data: {
            devices: [
              { id: 'abcd1234' },
            ],
          },
        },
      },
    ])

    await host.discoverDevices()

    expect(errors()).toEqual([])
    expect(host.config.credentials.token).toBe('test-token')
    expect(host.configureDevices).toHaveBeenCalledWith([
      { id: 'abcd1234' },
    ])
  })
  it.each(['debug', 'debugMode'])('never logs the token with logging set to %s', async (logging) => {
    const { host } = makeHost([
      {
        statusCode: 200,
        body: {
          status: 'OK',
          statusCode: 200,
          data: { token: 'test-token', userId: 'test-user' },
        },
      },
      {
        statusCode: 200,
        body: {
          statusCode: 200,
          data: { devices: [] },
        },
      },
    ])
    host.platformLogging = logging

    await host.discoverDevices()

    const lines = [
      host.log.info,
      host.log.warn,
      host.log.error,
      host.log.debug,
    ]
      .flatMap(level => vi.mocked(level).mock.calls.map((call: any[]) => call.join(' ')))
      .join('\n')
    expect(lines).not.toContain('test-token')
    expect(lines).not.toContain('test-user')
    // Still enough to see what the login answered
    expect(lines).toContain('Login: {"status":"OK","statusCode":200}')
    expect(lines).toContain('Login Token: received')
  })
})
