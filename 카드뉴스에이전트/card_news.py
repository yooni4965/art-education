import os
import json
from datetime import datetime
from anthropic import Anthropic
from openai import OpenAI
from PIL import Image, ImageDraw, ImageFont
import requests
from io import BytesIO


class CardNewsAgent:
    """카드뉴스를 자동 생성하는 에이전트"""

    def __init__(self, anthropic_key: str, openai_key: str):
        self.claude = Anthropic(api_key=anthropic_key)
        self.openai = OpenAI(api_key=openai_key)

    def generate(self, topic: str, num_pages: int = 5) -> dict:
        """주제를 받아 카드뉴스를 생성합니다."""
        # 1단계: Claude로 카드뉴스 콘텐츠 기획
        content = self._plan_content(topic, num_pages)

        # 2단계: DALL-E로 각 페이지 이미지 생성
        pages = self._generate_images(content["pages"])

        # 3단계: 이미지에 텍스트 합성
        output_dir = self._compose_pages(pages, topic)

        return {
            "topic": topic,
            "pages": content["pages"],
            "output_dir": output_dir,
        }

    def _plan_content(self, topic: str, num_pages: int) -> dict:
        """Claude를 사용해 카드뉴스 콘텐츠를 기획합니다."""
        response = self.claude.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=2000,
            messages=[
                {
                    "role": "user",
                    "content": f"""당신은 카드뉴스 콘텐츠 기획자입니다.
주제: {topic}
페이지 수: {num_pages}

각 페이지별로 아래 JSON 형식으로 기획해주세요:
{{
  "pages": [
    {{
      "page": 1,
      "title": "페이지 제목 (짧고 임팩트 있게)",
      "body": "본문 텍스트 (2-3문장)",
      "image_prompt": "이 페이지의 배경 이미지를 설명하는 영어 프롬프트"
    }}
  ]
}}

JSON만 출력하세요.""",
                }
            ],
        )

        text = response.content[0].text
        # JSON 블록 추출
        if "```json" in text:
            text = text.split("```json")[1].split("```")[0]
        elif "```" in text:
            text = text.split("```")[1].split("```")[0]

        return json.loads(text.strip())

    def _generate_images(self, pages: list) -> list:
        """DALL-E를 사용해 각 페이지 배경 이미지를 생성합니다."""
        results = []
        for page in pages:
            response = self.openai.images.generate(
                model="dall-e-3",
                prompt=page["image_prompt"] + ", modern card news style, clean design, vibrant colors",
                size="1024x1024",
                quality="standard",
                n=1,
            )

            image_url = response.data[0].url
            image_response = requests.get(image_url)
            image = Image.open(BytesIO(image_response.content))

            results.append({**page, "image": image})

        return results

    def _compose_pages(self, pages: list, topic: str) -> str:
        """이미지 위에 텍스트를 합성하여 최종 카드뉴스를 만듭니다."""
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        output_dir = f"output/{timestamp}_{topic[:20]}"
        os.makedirs(output_dir, exist_ok=True)

        for page in pages:
            img = page["image"].copy()
            draw = ImageDraw.Draw(img)

            # 반투명 오버레이
            overlay = Image.new("RGBA", img.size, (0, 0, 0, 140))
            img = Image.alpha_composite(img.convert("RGBA"), overlay)
            draw = ImageDraw.Draw(img)

            # 텍스트 그리기 (기본 폰트 사용)
            try:
                title_font = ImageFont.truetype("malgun.ttf", 48)
                body_font = ImageFont.truetype("malgun.ttf", 28)
            except OSError:
                title_font = ImageFont.load_default()
                body_font = ImageFont.load_default()

            # 제목
            draw.text(
                (512, 350),
                page["title"],
                font=title_font,
                fill="white",
                anchor="mm",
            )

            # 본문
            draw.text(
                (512, 550),
                page["body"],
                font=body_font,
                fill="white",
                anchor="mm",
            )

            # 저장
            filename = f"{output_dir}/page_{page['page']:02d}.png"
            img.convert("RGB").save(filename)

        return output_dir
