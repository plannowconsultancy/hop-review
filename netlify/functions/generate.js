export async function handler(event) {
let body = {};

try {
  body = JSON.parse(event.body || "{}");
} catch (e) {
  return {
    statusCode: 400,
    body: JSON.stringify({ error: "Invalid input" })
  };
}

const { L, R, H, E, Lang } = body;

const prompt = `L:${L}
R:${R}
H:${H}
E:${E}
Lang:${Lang}

Write a short, natural Google review.
Max 60 words. 1 paragraph only.`;

try {
const res = await fetch("https://api.anthropic.com/v1/messages", {
method: "POST",
headers: {
"Content-Type": "application/json",
"x-api-key": process.env.ANTHROPIC_API_KEY,
"anthropic-version": "2023-06-01"
},
body: JSON.stringify({
model: "claude-3-haiku-20240307",
max_tokens: 120,
messages: [{ role: "user", content: prompt }]
})
});

```
const data = await res.json();
const text = data.content?.[0]?.text || "";

return {
  statusCode: 200,
  body: JSON.stringify({ text })
};
```

} catch (err) {
return {
statusCode: 500,
body: JSON.stringify({ error: "API error" })
};
}
}
