import OpenAI from 'openai';
import { NextRequest } from 'next/server';
import { Subject } from '@/types';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const imageFile = formData.get('image') as File;
    const subject = formData.get('subject') as Subject;
    const count = parseInt(formData.get('count') as string, 10);

    if (!imageFile || !subject || !count) {
      return Response.json({ error: '필수 정보가 없습니다.' }, { status: 400 });
    }

    const bytes = await imageFile.arrayBuffer();
    const base64 = Buffer.from(bytes).toString('base64');
    const mimeType = imageFile.type;

    const analysisResponse = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: { url: `data:${mimeType};base64,${base64}` },
            },
            {
              type: 'text',
              text: `당신은 중학교 ${subject} 선생님입니다. 이 문제 이미지를 분석해주세요.

다음 JSON 형식으로만 응답하세요 (다른 텍스트 없이):
{
  "topic": "문제의 핵심 주제 (예: 시의 운율과 심상)",
  "concepts": ["관련 개념 1", "관련 개념 2", "관련 개념 3"],
  "conceptSummary": "이 단원의 중점 개념 요약 (3~5문장)",
  "similarProblems": [
    {
      "question": "문제 내용",
      "options": ["① 선택지1", "② 선택지2", "③ 선택지3", "④ 선택지4", "⑤ 선택지5"],
      "answer": "정답 (예: ②)",
      "explanation": "해설"
    }
  ],
  "fillInBlanks": [
    {
      "sentence": "( )에 들어갈 내용이 있는 문장",
      "answer": "정답",
      "hint": "힌트"
    }
  ]
}

- similarProblems는 정확히 ${count}개 생성
- fillInBlanks는 정확히 10개 생성
- 모든 문제는 업로드한 문제와 동일한 주제/단원에서 출제
- 중학교 수준에 맞게 작성`,
            },
          ],
        },
      ],
      max_tokens: 4000,
    });

    const content = analysisResponse.choices[0].message.content ?? '';
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return Response.json({ error: 'AI 응답 파싱 실패' }, { status: 500 });
    }

    const result = JSON.parse(jsonMatch[0]);
    return Response.json(result);
  } catch (error) {
    console.error('분석 오류:', error);
    return Response.json({ error: '문제 분석 중 오류가 발생했습니다.' }, { status: 500 });
  }
}
