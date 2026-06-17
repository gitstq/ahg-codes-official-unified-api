#!/usr/bin/env python3
"""
蓝鹰AI网关 - Python 调用示例
BlueEagle AI Gateway - Python Demo
Website: https://ahg.codes
"""

from openai import OpenAI
import json


def main():
    # ============================================
    # 配置区 - 替换为你的真实API Key
    # ============================================
    API_KEY = "sk-your-api-key-here"
    BASE_URL = "https://ahg.codes/v1"

    # 初始化客户端（唯一需要修改的就是 base_url）
    client = OpenAI(
        api_key=API_KEY,
        base_url=BASE_URL
    )

    print("=" * 50)
    print("  BlueEagle AI Gateway - Python Demo")
    print("  Website: https://ahg.codes")
    print("=" * 50)

    # ============================================
    # 示例1: GPT-4o 基础对话
    # ============================================
    print("\n▶ 示例1: GPT-4o 基础对话")
    print("-" * 40)

    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "你是一个有用的AI助手。"},
            {"role": "user", "content": "请用一句话介绍蓝鹰AI网关的优势"}
        ]
    )
    print(f"回复: {response.choices[0].message.content}")

    # ============================================
    # 示例2: Claude Sonnet 4 对话（通过OpenAI兼容接口）
    # ============================================
    print("\n▶ 示例2: Claude Sonnet 4 对话")
    print("-" * 40)

    response = client.chat.completions.create(
        model="claude-sonnet-4-20250514",
        messages=[
            {"role": "user", "content": "Tell me a short fun fact about AI."}
        ]
    )
    print(f"回复: {response.choices[0].message.content}")

    # ============================================
    # 示例3: 流式输出 (Streaming)
    # ============================================
    print("\n▶ 示例3: GPT-4o 流式输出")
    print("-" * 40)

    stream = client.chat.completions.create(
        model="gpt-4o",
        stream=True,
        messages=[
            {"role": "user", "content": "从1数到5，每个数字一行"}
        ]
    )

    print("流式输出: ", end="", flush=True)
    for chunk in stream:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print()

    # ============================================
    # 示例4: 查看可用模型列表
    # ============================================
    print("\n▶ 示例4: 可用模型列表")
    print("-" * 40)

    models = client.models.list()
    for model in models.data:
        print(f"  - {model.id}")

    print("\n" + "=" * 50)
    print("运行完毕！官网: https://ahg.codes")
    print("=" * 50)


if __name__ == "__main__":
    main()