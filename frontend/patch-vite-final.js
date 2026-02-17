const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, 'node_modules/vite/dist/node/chunks/dep-BK3b2jBa.js');

if (fs.existsSync(targetFile)) {
    let content = fs.readFileSync(targetFile, 'utf8');

    // The exact offending line found in the file view:
    // webSocketToken: Buffer.from(
    //   crypto$2.getRandomValues(new Uint8Array(9))
    // ).toString("base64url"),

    // We search for the function call part
    const searchString = 'crypto$2.getRandomValues(new Uint8Array(9))';
    const replacement = 'Uint8Array.from({length: 9}, () => Math.floor(Math.random() * 256))';

    if (content.includes(searchString)) {
        content = content.replace(searchString, replacement);
        fs.writeFileSync(targetFile, content, 'utf8');
        logger.info('Successfully patched Vite dependency (webSocketToken generation).');
    } else {
        logger.error('Could not find the exact string. Checking for variations...');
        // Try regex just in case whitespace differs (though readFileSync should match view_file)
        const regex = /crypto\$2\.getRandomValues\(\s*new\s+Uint8Array\(9\)\s*\)/;
        if (regex.test(content)) {
            content = content.replace(regex, replacement);
            fs.writeFileSync(targetFile, content, 'utf8');
            logger.info('Successfully patched Vite dependency (regex match).');
        } else {
            logger.error('Patch failed. String not found.');
        }
    }
} else {
    console.error('Target file not found:', targetFile);
}
