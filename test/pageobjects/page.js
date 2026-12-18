export default class Page {

    open(path) {
        return browser.url('/' + path)
    }

    makeUniqueName(label) {
        const timeNumber = Date.now()
        const uniqueName = 'AUTO - Parker - ' + label + ' ' + timeNumber
        return uniqueName
    }

    makeLongText(length) {
        let text = ''
        for (let i = 0; i < length; i++) {
            text = text + 'a'
        }
        return text
    }
}
