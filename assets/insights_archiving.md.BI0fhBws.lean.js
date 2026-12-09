import{Ct as e,at as t,it as n,jt as r,n as i,ot as a,st as o,tt as s,yt as c}from"./chunks/framework.iDWRUAdz.js";import"./chunks/assets.BU1t2909.js";var l=JSON.parse(`{"title":"Archiving","description":"","frontmatter":{},"headers":[],"relativePath":"insights/archiving.md","filePath":"insights/archiving.md","lastUpdated":1794493258000}`),u={name:`insights/archiving.md`};function d(i,l,u,d,f,p){let m=e(`BadgePro`),h=e(`PluginTabsTab`),g=e(`PluginTabs`);return c(),n(`div`,null,[l[2]||=s(`h1`,{id:`archiving`,tabindex:`-1`},[a(`Archiving `),s(`a`,{class:`header-anchor`,href:`#archiving`,"aria-label":`Permalink to “Archiving”`},`​`)],-1),o(m),l[3]||=t("",22),o(g,null,{default:r(()=>[o(h,{label:`Generate private keys with GPG`},{default:r(()=>[...l[0]||=[s(`p`,null,[a(`Use following commands to generate an elliptic curve encryption key with `),s(`code`,null,`gpg`),a(`. Be sure to protect the key with a strong password and make backups. If you lose all your private keys, you can no longer restore archives.`)],-1),s(`div`,{class:`language- line-numbers-mode`,dir:`ltr`},[s(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),s(`span`,{class:`lang`}),s(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[s(`code`,null,[s(`span`,{class:`line`},[s(`span`,null,`cat << EOF > config.txt`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Key-Type: ECDSA`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Key-Curve: nistp521`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Subkey-Type: ECDH`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Subkey-Curve: nistp521`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Subkey-Usage: encrypt`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Expire-Date: 0`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Name-Comment: SysReptor Archiving`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Name-Real: <your name>`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Name-Email: <your email>`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`EOF`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`gpg --batch --generate-key config.txt`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`gpg --list-secret-keys --keyid-format=long`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`gpg --armor --export <key-id>`)])])]),s(`div`,{class:`line-numbers-wrapper`,"aria-hidden":`true`},[s(`span`,{class:`line-number`},`1`),s(`br`),s(`span`,{class:`line-number`},`2`),s(`br`),s(`span`,{class:`line-number`},`3`),s(`br`),s(`span`,{class:`line-number`},`4`),s(`br`),s(`span`,{class:`line-number`},`5`),s(`br`),s(`span`,{class:`line-number`},`6`),s(`br`),s(`span`,{class:`line-number`},`7`),s(`br`),s(`span`,{class:`line-number`},`8`),s(`br`),s(`span`,{class:`line-number`},`9`),s(`br`),s(`span`,{class:`line-number`},`10`),s(`br`),s(`span`,{class:`line-number`},`11`),s(`br`),s(`span`,{class:`line-number`},`12`),s(`br`),s(`span`,{class:`line-number`},`13`),s(`br`),s(`span`,{class:`line-number`},`14`),s(`br`),s(`span`,{class:`line-number`},`15`),s(`br`)])],-1)]]),_:1}),o(h,{label:`Generate private keys on YubiKey 5`},{default:r(()=>[...l[1]||=[s(`p`,null,`Use the following command to generate a new Elliptic Curve key pair on a YubiKey 5. The private key is generated on the YubiKey and never leaves the device. Beware that you cannot backup the key. We recommend that you add a second key as a fallback in case you lose your YubiKey.`,-1),s(`div`,{class:`language- line-numbers-mode`,dir:`ltr`},[s(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),s(`span`,{class:`lang`}),s(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[s(`code`,null,[s(`span`,{class:`line`},[s(`span`,null,`gpg --card-edit`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`                        `)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Reader ...........: Yubico YubiKey FIDO CCID 00 00`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Application ID ...: XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Application type .: OpenPGP`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Version ..........: 3.4`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Manufacturer .....: Yubico`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Serial number ....: 19763721`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Name of cardholder: [not set]`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Language prefs ...: [not set]`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Salutation .......:`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`URL of public key : [not set]`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Login data .......: [not set]`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Signature PIN ....: not forced`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Key attributes ...: rsa2048 rsa2048 rsa2048`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Max. PIN lengths .: 127 127 127`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`PIN retry counter : 3 0 3`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Signature counter : 0`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`KDF setting ......: off`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`UIF setting ......: Sign=off Decrypt=off Auth=off`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Signature key ....: [none]`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Encryption key....: [none]`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Authentication key: [none]`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`General key info..: [none]`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`gpg/card> admin`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Admin commands are allowed`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`# Change Yubikey Pin (optional)`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`# Hint: default pin is 123456, default admin pin is 12345678`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`gpg/card> passwd`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`gpg: OpenPGP card no. XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX detected`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`1 - change PIN`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`2 - unblock PIN`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`3 - change Admin PIN`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`4 - set the Reset Code`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Q - quit`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Your selection? 3`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`PIN changed.`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`1 - change PIN`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`2 - unblock PIN`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`3 - change Admin PIN`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`4 - set the Reset Code`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Q - quit`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Your selection? 1`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`PIN changed.`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`1 - change PIN`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`2 - unblock PIN`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`3 - change Admin PIN`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`4 - set the Reset Code`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Q - quit`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Your selection? Q`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`gpg/card> name`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Cardholder's surname: <your name>`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Cardholder's given name: <your name>`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`# Change key type to elliptic curve (optional)`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`gpg/card> key-attr`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Changing card key attribute for: Signature key`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Please select what kind of key you want:`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0(1) RSA`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0(2) ECC`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Your selection? 2`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Please select which elliptic curve you want:`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0(1) Curve 25519 *default*`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0(4) NIST P-384`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Your selection? 1`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`The card will now be re-configured to generate a key of type: ed25519`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Note: There is no guarantee that the card supports the requested`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0\xA0\xA0\xA0key type or size.  If the key generation does not succeed,`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0\xA0\xA0\xA0please check the documentation of your card to see which`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0\xA0\xA0\xA0key types and sizes are supported.`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Changing card key attribute for: Encryption key`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Please select what kind of key you want:`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0(1) RSA`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0(2) ECC`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Your selection? 2`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Please select which elliptic curve you want:`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0(1) Curve 25519 *default*`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0(4) NIST P-384`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Your selection? 1`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`The card will now be re-configured to generate a key of type: cv25519`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Changing card key attribute for: Authentication key`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Please select what kind of key you want:`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0(1) RSA`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0(2) ECC`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Your selection? 2`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Please select which elliptic curve you want:`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0(1) Curve 25519 *default*`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0(4) NIST P-384`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Your selection? 1`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`The card will now be re-configured to generate a key of type: ed25519`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`# Generate key pair`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`gpg/card> generate`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Make off-card backup of encryption key? (Y/n) n`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Please specify how long the key should be valid.`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`0 = key does not expire`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0\xA0<n>  = key expires in n days`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0<n>w = key expires in n weeks`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0<n>m = key expires in n months`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`\xA0\xA0\xA0<n>y = key expires in n years`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Key is valid for? (0) 0`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Key does not expire at all`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Is this correct? (y/N) y`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`GnuPG needs to construct a user ID to identify your key.`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Real name: <your name>`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Email address: <your email>`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Comment: SysReptor Archiving Key`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`You selected this USER-ID:`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`"<your name> (SysReptor Archiving Key) <your email>"`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`Change (N)ame, (C)omment, (E)mail or (O)kay/(Q)uit? O`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`public and secret key created and signed.`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`gpg/card> quit`)]),a(`
`),s(`span`,{class:`line`},[s(`span`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`gpg --list-secret-keys --keyid-format=long`)]),a(`
`),s(`span`,{class:`line`},[s(`span`,null,`gpg --armor --export <key-id>`)])])]),s(`div`,{class:`line-numbers-wrapper`,"aria-hidden":`true`},[s(`span`,{class:`line-number`},`1`),s(`br`),s(`span`,{class:`line-number`},`2`),s(`br`),s(`span`,{class:`line-number`},`3`),s(`br`),s(`span`,{class:`line-number`},`4`),s(`br`),s(`span`,{class:`line-number`},`5`),s(`br`),s(`span`,{class:`line-number`},`6`),s(`br`),s(`span`,{class:`line-number`},`7`),s(`br`),s(`span`,{class:`line-number`},`8`),s(`br`),s(`span`,{class:`line-number`},`9`),s(`br`),s(`span`,{class:`line-number`},`10`),s(`br`),s(`span`,{class:`line-number`},`11`),s(`br`),s(`span`,{class:`line-number`},`12`),s(`br`),s(`span`,{class:`line-number`},`13`),s(`br`),s(`span`,{class:`line-number`},`14`),s(`br`),s(`span`,{class:`line-number`},`15`),s(`br`),s(`span`,{class:`line-number`},`16`),s(`br`),s(`span`,{class:`line-number`},`17`),s(`br`),s(`span`,{class:`line-number`},`18`),s(`br`),s(`span`,{class:`line-number`},`19`),s(`br`),s(`span`,{class:`line-number`},`20`),s(`br`),s(`span`,{class:`line-number`},`21`),s(`br`),s(`span`,{class:`line-number`},`22`),s(`br`),s(`span`,{class:`line-number`},`23`),s(`br`),s(`span`,{class:`line-number`},`24`),s(`br`),s(`span`,{class:`line-number`},`25`),s(`br`),s(`span`,{class:`line-number`},`26`),s(`br`),s(`span`,{class:`line-number`},`27`),s(`br`),s(`span`,{class:`line-number`},`28`),s(`br`),s(`span`,{class:`line-number`},`29`),s(`br`),s(`span`,{class:`line-number`},`30`),s(`br`),s(`span`,{class:`line-number`},`31`),s(`br`),s(`span`,{class:`line-number`},`32`),s(`br`),s(`span`,{class:`line-number`},`33`),s(`br`),s(`span`,{class:`line-number`},`34`),s(`br`),s(`span`,{class:`line-number`},`35`),s(`br`),s(`span`,{class:`line-number`},`36`),s(`br`),s(`span`,{class:`line-number`},`37`),s(`br`),s(`span`,{class:`line-number`},`38`),s(`br`),s(`span`,{class:`line-number`},`39`),s(`br`),s(`span`,{class:`line-number`},`40`),s(`br`),s(`span`,{class:`line-number`},`41`),s(`br`),s(`span`,{class:`line-number`},`42`),s(`br`),s(`span`,{class:`line-number`},`43`),s(`br`),s(`span`,{class:`line-number`},`44`),s(`br`),s(`span`,{class:`line-number`},`45`),s(`br`),s(`span`,{class:`line-number`},`46`),s(`br`),s(`span`,{class:`line-number`},`47`),s(`br`),s(`span`,{class:`line-number`},`48`),s(`br`),s(`span`,{class:`line-number`},`49`),s(`br`),s(`span`,{class:`line-number`},`50`),s(`br`),s(`span`,{class:`line-number`},`51`),s(`br`),s(`span`,{class:`line-number`},`52`),s(`br`),s(`span`,{class:`line-number`},`53`),s(`br`),s(`span`,{class:`line-number`},`54`),s(`br`),s(`span`,{class:`line-number`},`55`),s(`br`),s(`span`,{class:`line-number`},`56`),s(`br`),s(`span`,{class:`line-number`},`57`),s(`br`),s(`span`,{class:`line-number`},`58`),s(`br`),s(`span`,{class:`line-number`},`59`),s(`br`),s(`span`,{class:`line-number`},`60`),s(`br`),s(`span`,{class:`line-number`},`61`),s(`br`),s(`span`,{class:`line-number`},`62`),s(`br`),s(`span`,{class:`line-number`},`63`),s(`br`),s(`span`,{class:`line-number`},`64`),s(`br`),s(`span`,{class:`line-number`},`65`),s(`br`),s(`span`,{class:`line-number`},`66`),s(`br`),s(`span`,{class:`line-number`},`67`),s(`br`),s(`span`,{class:`line-number`},`68`),s(`br`),s(`span`,{class:`line-number`},`69`),s(`br`),s(`span`,{class:`line-number`},`70`),s(`br`),s(`span`,{class:`line-number`},`71`),s(`br`),s(`span`,{class:`line-number`},`72`),s(`br`),s(`span`,{class:`line-number`},`73`),s(`br`),s(`span`,{class:`line-number`},`74`),s(`br`),s(`span`,{class:`line-number`},`75`),s(`br`),s(`span`,{class:`line-number`},`76`),s(`br`),s(`span`,{class:`line-number`},`77`),s(`br`),s(`span`,{class:`line-number`},`78`),s(`br`),s(`span`,{class:`line-number`},`79`),s(`br`),s(`span`,{class:`line-number`},`80`),s(`br`),s(`span`,{class:`line-number`},`81`),s(`br`),s(`span`,{class:`line-number`},`82`),s(`br`),s(`span`,{class:`line-number`},`83`),s(`br`),s(`span`,{class:`line-number`},`84`),s(`br`),s(`span`,{class:`line-number`},`85`),s(`br`),s(`span`,{class:`line-number`},`86`),s(`br`),s(`span`,{class:`line-number`},`87`),s(`br`),s(`span`,{class:`line-number`},`88`),s(`br`),s(`span`,{class:`line-number`},`89`),s(`br`),s(`span`,{class:`line-number`},`90`),s(`br`),s(`span`,{class:`line-number`},`91`),s(`br`),s(`span`,{class:`line-number`},`92`),s(`br`),s(`span`,{class:`line-number`},`93`),s(`br`),s(`span`,{class:`line-number`},`94`),s(`br`),s(`span`,{class:`line-number`},`95`),s(`br`),s(`span`,{class:`line-number`},`96`),s(`br`),s(`span`,{class:`line-number`},`97`),s(`br`),s(`span`,{class:`line-number`},`98`),s(`br`),s(`span`,{class:`line-number`},`99`),s(`br`),s(`span`,{class:`line-number`},`100`),s(`br`),s(`span`,{class:`line-number`},`101`),s(`br`),s(`span`,{class:`line-number`},`102`),s(`br`),s(`span`,{class:`line-number`},`103`),s(`br`),s(`span`,{class:`line-number`},`104`),s(`br`),s(`span`,{class:`line-number`},`105`),s(`br`),s(`span`,{class:`line-number`},`106`),s(`br`),s(`span`,{class:`line-number`},`107`),s(`br`),s(`span`,{class:`line-number`},`108`),s(`br`),s(`span`,{class:`line-number`},`109`),s(`br`),s(`span`,{class:`line-number`},`110`),s(`br`),s(`span`,{class:`line-number`},`111`),s(`br`),s(`span`,{class:`line-number`},`112`),s(`br`),s(`span`,{class:`line-number`},`113`),s(`br`),s(`span`,{class:`line-number`},`114`),s(`br`),s(`span`,{class:`line-number`},`115`),s(`br`),s(`span`,{class:`line-number`},`116`),s(`br`),s(`span`,{class:`line-number`},`117`),s(`br`),s(`span`,{class:`line-number`},`118`),s(`br`),s(`span`,{class:`line-number`},`119`),s(`br`),s(`span`,{class:`line-number`},`120`),s(`br`),s(`span`,{class:`line-number`},`121`),s(`br`),s(`span`,{class:`line-number`},`122`),s(`br`),s(`span`,{class:`line-number`},`123`),s(`br`),s(`span`,{class:`line-number`},`124`),s(`br`),s(`span`,{class:`line-number`},`125`),s(`br`),s(`span`,{class:`line-number`},`126`),s(`br`),s(`span`,{class:`line-number`},`127`),s(`br`),s(`span`,{class:`line-number`},`128`),s(`br`)])],-1)]]),_:1})]),_:1}),l[4]||=t("",17)])}var f=i(u,[[`render`,d]]);export{l as __pageData,f as default};