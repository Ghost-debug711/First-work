# Run from the repository directory. The password is masked and is never passed in command arguments.
$ErrorActionPreference = 'Stop'
$password = Read-Host 'Enter a new studio owner password (at least 16 characters)' -AsSecureString
if ($password.Length -lt 16 -or $password.Length -gt 256) { $password.Dispose(); throw 'Use 16 to 256 characters.' }
$pointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($password)
try {
    [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes([Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer))) |
        node -e "const fs=require('node:fs');const c=require('node:crypto');const p=Buffer.from(fs.readFileSync(0,'utf8').trim(),'base64');const s=c.randomBytes(16).toString('hex');process.stdout.write(s+':'+c.scryptSync(p,s,64).toString('hex')+'\n')"
} finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer)
    $password.Dispose()
}
