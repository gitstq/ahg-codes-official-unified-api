#!/bin/bash
# ============================================
# 蓝鹰AI网关 - curl 调用示例
# BlueEagle AI Gateway - curl Examples
# Website: https://ahg.codes
# ============================================

# 配置你的API Key（从 https://ahg.codes 获取）
API_KEY="sk-your-api-key-here"
BASE_URL="https://ahg.codes/v1"

echo "====================================="
echo "  BlueEagle AI Gateway - curl Demo"
echo "====================================="
echo ""

# ---- 示例1: OpenAI GPT-4o ----
echo "▶ 示例1: GPT-4o 对话"
echo "-------------------------------------"
curl "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "你是一个有用的助手。"},
      {"role": "user", "content": "用一句话介绍蓝鹰AI网关"}
    ]
  }' 2>/dev/null | python3 -m json.tool

echo ""
echo ""

# ---- 示例2: Claude Sonnet 4 ----
echo "▶ 示例2: Claude Sonnet 4 对话"
echo "-------------------------------------"
curl "$BASE_URL/messages" \
  -H "Content-Type: application/json" \
  -H "x-api-key: $API_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -d '{
    "model": "claude-sonnet-4-20250514",
    "max_tokens": 300,
    "messages": [
      {"role": "user", "content": "What is the meaning of life? Answer briefly."}
    ]
  }' 2>/dev/null | python3 -m json.tool

echo ""
echo ""

# ---- 示例3: 流式输出 ----
echo "▶ 示例3: GPT-4o 流式输出 (Streaming)"
echo "-------------------------------------"
curl "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "gpt-4o",
    "stream": true,
    "messages": [
      {"role": "user", "content": "从1数到5"}
    ]
  }' 2>/dev/null

echo ""
echo "====================================="
echo "  示例运行完毕！"
echo "  官网: https://ahg.codes"
echo "====================================="