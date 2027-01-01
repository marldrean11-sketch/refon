import assert from 'node:assert/strict'
import test from 'node:test'
import { validateLoginForm, validateRegisterForm } from './auth.validation.js'

const emailAtLimit = `${'a'.repeat(316)}@b.c`
const emailOverLimit = `${'a'.repeat(317)}@b.c`

test('login accepts an email at the API limit', () => {
  assert.deepEqual(validateLoginForm({ email: emailAtLimit, password: 'pass' }), {})
})

test('login rejects an email over the API limit', () => {
  assert.equal(
    validateLoginForm({ email: emailOverLimit, password: 'pass' }).email,
    'Email must be 320 characters or fewer.',
  )
})

test('registration rejects an email over the API limit', () => {
  assert.equal(
    validateRegisterForm({
      name: 'Sam Buyer',
      email: emailOverLimit,
      password: 'p',
      role: 'BUYER',
    }).email,
    'Email must be 320 characters or fewer.',
  )
})

test('login accepts a password at the API limit', () => {
  assert.deepEqual(validateLoginForm({ email: 'buyer@example.com', password: 'p'.repeat(72) }), {})
})

test('login rejects a password over the API limit', () => {
  assert.equal(
    validateLoginForm({ email: 'buyer@example.com', password: 'p'.repeat(73) }).password,
    'Password must be 72 characters or fewer.',
  )
})
