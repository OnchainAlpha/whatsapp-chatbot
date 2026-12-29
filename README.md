# WhatsApp Chatbot Simulator with an Interactive FAQ Menu

**[Try the live demo →](https://onchainalpha.github.io/whatsapp-chatbot/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Explore a fictional print studio’s FAQ. Pick a question, follow the menu one step deeper and inspect the conversation path.

![A studio FAQ chat preview with two main topics, a breadcrumb trail and an exit control](preview.png)

## Try it in your browser

1. Choose **Plan a visit**, then **Where is the entrance?**. The conversation shows both selections and the studio’s sample answer.
2. Select **Back** to return to the last menu. Choose **Main menu** and browse **Workshop materials** instead.
3. Choose **Exit chat** to close the session. The only available action is a fresh start.

Each button corresponds to an allowed edge in a small decision tree. A stale selection from another branch is rejected. Back removes one selection and reconstructs the visible path.

The answers come from a fixed fictional FAQ. Exit clears the current path. No chat history, reminders or live bot connection are created. This independent Wirebrain simulation uses fictional examples. It has no official affiliation with WhatsApp. It connects to no messaging account and sends no messages. Your edits stay in the page.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { faqStep, faqView } = require("./model.js");
const path = faqStep(faqStep([], "visit"), "entrance");
console.log(faqView(path).label); // Where is the entrance?
```

[Download the demo](https://github.com/OnchainAlpha/whatsapp-chatbot/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20whatsapp-chatbot) to request access. Mention `whatsapp-chatbot` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
