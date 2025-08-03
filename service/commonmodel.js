const crypto = require("crypto");
const algorithm = "aes-256-cbc";
const initVector = Buffer.from('nelsonrajan31211');
const Securitykey = Buffer.from('jes90sesuraj');
let hash = crypto.createHash('sha256').update(Securitykey).digest();
let hashstring = hash.toString('hex').substring(0, 32);

var self = module.exports = {
    Encription: (inputs) => {
        return new Promise(async function (resolve, reject) {
            const cipher = crypto.createCipheriv(algorithm, hashstring, initVector);
            let encryptedData = cipher.update(JSON.stringify(inputs), "utf-8", "base64");
            encryptedData += cipher.final("base64");
            console.log("Encrypted message: " + encryptedData);
            return resolve(encryptedData);
        })
    },
    Dencription: (encryptedData) => {
        return new Promise(async function (resolve, reject) {
            const decipher = crypto.createDecipheriv(algorithm, Securitykey, initVector);
            let decryptedData = decipher.update(encryptedData, "base64", "utf-8");
            decryptedData += decipher.final("utf-8");
            return resolve(decryptedData);
        })
    }

}

