const fs = require('fs');
const path = require('path');

// Target the specific file in the node_modules
const targetFile = path.join(__dirname, 'node_modules/vite/dist/node/chunks/dep-BK3b2jBa.js');

if (fs.existsSync(targetFile)) {
    let content = fs.readFileSync(targetFile, 'utf8');

    // The problematic code usually looks like:
    // const hex = crypto$2.getRandomValues(new Uint8Array(32)).toString("hex");
    // or
    // crypto.getRandomValues(...)

    // We'll replace the entire definition of 'hex' if we can find it, 
    // or just the crypto call.

    // Strategy: Find the specific crypto call and replace it with a Math.random fallback
    // The 'crypto$2' variable name might vary, so we look for .getRandomValues

    const regex = /[a-zA-Z0-9_$]+\.getRandomValues\(new Uint8Array\(32\)\)\.toString\("hex"\)/g;

    if (regex.test(content)) {
        console.log('Found crypto.getRandomValues pattern. Patching...');
        const newContent = content.replace(regex, '(Math.random().toString(16).substring(2) + Math.random().toString(16).substring(2)).substring(0, 64)');
        fs.writeFileSync(targetFile, newContent, 'utf8');
        console.log('Successfully patched Vite dependency.');
    } else {
        console.log('Pattern not found. Checking if already patched...');
        if (content.includes('Math.random().toString(16)')) {
            console.log('Seems already patched.');
        } else {
            console.error('Could not find pattern to patch. File content sample:');
            // Print a small chunk around where "getRandomValues" appears
            const idx = content.indexOf('getRandomValues');
            if (idx !== -1) {
                console.log(content.substring(idx - 50, idx + 100));
            } else {
                console.log('getRandomValues not found in file.');
            }
        }
    }
} else {
    console.error('Target file not found:', targetFile);
}
