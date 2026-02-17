const crypto = require('crypto');

if (typeof globalThis.crypto === 'undefined') {
    globalThis.crypto = {
        // @ts-ignore
        getRandomValues: (arr) => crypto.randomBytes(arr.length)
    }
}
