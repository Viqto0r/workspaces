class Logger {
  #now() {
    return new Date().toISOString()
  }

  log(message) {
    console.log(`[${this.#now()}]: ${message}`)
  }

  error(message) {
    console.error(`[${this.#now()}]: ${message}`)
  }

  warn(message) {
    console.warn(`[${this.#now()}]: ${message}`)
  }

  info(message) {
    console.info(`[${this.#now()}]: ${message}`)
  }
}

export const logger = new Logger()
