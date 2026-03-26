import os
from dotenv import load_dotenv
from card_news import CardNewsAgent

load_dotenv()

def main():
    agent = CardNewsAgent(
        anthropic_key=os.getenv("ANTHROPIC_API_KEY"),
        openai_key=os.getenv("OPENAI_API_KEY"),
    )

    topic = input("카드뉴스 주제를 입력하세요: ")
    num_pages = int(input("페이지 수 (기본 5): ") or "5")

    result = agent.generate(topic=topic, num_pages=num_pages)

    print(f"\n✅ 카드뉴스 생성 완료!")
    print(f"📁 저장 위치: {result['output_dir']}")
    for i, page in enumerate(result["pages"], 1):
        print(f"  {i}. {page['title']}")

if __name__ == "__main__":
    main()
