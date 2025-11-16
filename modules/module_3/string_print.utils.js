import { stringUtils } from 'module_4/index.js'
import { logger } from '../module_2/logger.js'

const { capitalize, kebabCase, camelCase } = stringUtils

export const printCapitalize = (str) => logger.log(capitalize(str))

export const printKebabCase = (str) => logger.log(kebabCase(str))

export const printCamelCase = (str) => logger.log(camelCase(str))
