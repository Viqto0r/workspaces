import {
  sum,
  divide,
  multiply,
  subtract,
} from './modules/module_1/math.utils.js'
import { logger } from './modules/module_2/logger.js'
import { printMultiply, printSum } from './modules/module_3/math_print.utils.js'
import {
  printCamelCase,
  printCapitalize,
  printKebabCase,
} from './modules/module_3/string_print.utils.js'

const a = sum(1, 2)
logger.log(a)

const b = divide(10, 2)
logger.log(b)

const c = multiply(2, 3)
logger.log(c)

const d = subtract(5, 2)
logger.log(d)

printSum(100, 200)
printMultiply(100, 200)

printCapitalize('hello world')
printKebabCase('hello world')
printCamelCase('hello world')
