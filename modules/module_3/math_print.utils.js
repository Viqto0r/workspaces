import { multiply, sum } from '../module_1/math.utils.js'
import { logger } from '../module_2/logger.js'

export const printSum = (...rest) => logger.log(sum(...rest))

export const printMultiply = (...rest) => logger.log(multiply(...rest))
