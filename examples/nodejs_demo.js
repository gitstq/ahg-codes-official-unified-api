/**
 * 蓝鹰AI网关 - Node.js 调用示例
 * BlueEagle AI Gateway - Node.js Demo
 * Website: https://ahg.codes
 */

import OpenAI from 'openai';

// ============================================
// 配置区 - 替换为你的真实API Key
// ============================================
const API_KEY = 'sk-your-api-key-here';
const BASE_URL = 'https://ahg.codes/v1';

// 初始化客户端（唯一需要修改的就是 baseURL）
const client = new OpenAI({
  apiKey: API_KEY,
  baseURL: BASE_URL,
});

console.log('='.repeat(50));
console.log('  BlueEagle AI Gateway - Node.js Demo');
console.log('  Website: https://ahg.codes');
console.log('='.repeat(50));

async function main() {
  // ============================================
  // 示例1: GPT-4o 基础对话
  // ============================================
  console.log('\n▶ 示例1: GPT-4o 基础对话');
  console.log('-'.repeat(40));

  const response1 = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: '你是一个有用的AI助手。' },
      { role: 'user', content: '请用一句话介绍蓝鹰AI网关的优势' },
    ],
  });
  console.log(`回复: ${response1.choices[0].message.content}`);

  // ============================================
  // 示例2: Claude Sonnet 4 对话（通过OpenAI兼容接口）
  // ============================================
  console.log('\n▶ 示例2: Claude Sonnet 4 对话');
  console.log('-'.repeat(40));

  const response2 = await client.chat.completions.create({
    model: 'claude-sonnet-4-20250514',
    messages: [
      { role: 'user', content: 'Tell me a short fun fact about AI.' },
    ],
  });
  console.log(`回复: ${response2.choices[0].message.content}`);

  // ============================================
  // 示例3: 流式输出 (Streaming)
  // ============================================
  console.log('\n▶ 示例3: GPT-4o 流式输出');
  console.log('-'.repeat(40));

  const stream = await client.chat.completions.create({
    model: 'gpt-4o',
    stream: true,
    messages: [
      { role: 'user', content: '从1数到5，每个数字一行' },
    ],
  });

  process.stdout.write('流式输出: ');
  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content || '';
    process.stdout.write(content);
  }
  console.log('\n');

  // ============================================
  // 示例4: 查看可用模型列表
  // ============================================
  console.log('\n▶ 示例4: 可用模型列表');
  console.log('-'.repeat(40));

  const models = await client.models.list();
  for (const model of models.data) {
    console.log(`  - ${model.id}`);
  }

  console.log('\n' + '='.repeat(50));
  console.log('运行完毕！官网: https://ahg.codes');
  console.log('='.repeat(50));
}

main().catch(console.error);