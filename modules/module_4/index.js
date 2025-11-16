import _ from 'lodash'

export const stringUtils = {
  capitalize: (str) => _.capitalize(str),
  camelCase: (str) => _.camelCase(str),
  kebabCase: (str) => _.kebabCase(str),
}
