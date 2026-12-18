process.loadEnvFile()

export const config = {
    runner: 'local',
    specs: ['./test/specs/**/*.js'],
    maxInstances: 1,
    capabilities: [{ browserName: 'chrome' }],

    baseUrl: 'https://app.thecasework.com/',
    waitforTimeout: 15000,
    logLevel: 'error',

    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: { ui: 'bdd', timeout: 120000 }
}
