import { fare } from './taxi'

describe('function taxi', () => {
  test('should return 0 when distance is 0', () => {
    expect(fare(0)).toBe(0)
  })
})
