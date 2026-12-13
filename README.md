# LINE Flex Check

An offline, Thai-language checker for common LINE Flex Message JSON mistakes. Paste a message and see which field to fix, before trying it in LINE.

## Quick start / วิธีใช้

1. Open `LINE-Flex-Check.html` in a desktop browser. No server, login, installation, or token.
2. Try **ตัวอย่างถูก** (valid example) or **ตัวอย่างมีปัญหา** (example with errors).
3. Paste your JSON and click **ตรวจ JSON** (check). Results include paths such as `$.contents.body.contents[0].text`.

รองรับข้อความแบบ `flex` และข้อมูลเฉพาะตัวป้ายแบบ `bubble` หรือ `carousel` มีตัวอย่างเพิ่มเติมในโฟลเดอร์ `examples`

## Scope and privacy

- Checks JSON syntax, common Flex container and component fields, carousel counts, and approximate size warnings. It does not implement every LINE rule or render a Flex preview.
- A clean result is not a substitute for LINE's API validation or Flex Message Simulator. See the [LINE Messaging API reference](https://developers.line.biz/en/reference/messaging-api/#flex-message).
- The HTML file runs locally. It does not upload submitted JSON, save it to local storage, or send messages through LINE.
- Example messages contain fictional data. Do not include credentials or information about customers in issues or contributions.
- This is an independent tool and is not affiliated with LINE.

## Development

No dependencies. Run the validator checks and UI event simulation with Node.js:

```sh
node test.cjs
node ui-test.cjs
```

For proposed changes, include a minimal synthetic example and the corresponding LINE documentation when possible.
