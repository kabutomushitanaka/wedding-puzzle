// サーバーレス関数：正解トークンを検証→ゼクシィに302でリダイレクト
const ALLOWED = (process.env.ALLOWED_HASHES || "")
  .split(",").map(s => s.trim()).filter(Boolean);

exports.handler = async (event) => {
  const key = event.queryStringParameters?.key || "";
  if (!key) {
    return { statusCode: 400, body: JSON.stringify({ message: "key required" }) };
  }
  if (ALLOWED.includes(key)) {
    return {
      statusCode: 302,
      headers: { Location: process.env.ZEXY_URL },
      body: ""
    };
  }
  return { statusCode: 403, body: JSON.stringify({ message: "forbidden" }) };
};
