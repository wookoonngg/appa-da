/**
 * SHA-256 해시 함수
 *
 * 발표 대본의 설명대로 해시 함수는 두 가지 핵심 특성을 가진다:
 *  1) 일방향성(One-way): 입력값으로 해시를 만들 수는 있지만, 해시로부터
 *     원본 입력값을 역산할 수 없다.
 *  2) 충돌 저항성(Collision-resistant): 입력값이 아주 조금만 바뀌어도
 *     전혀 다른 해시값이 나온다.
 *
 * 브라우저 내장 Web Crypto API(SubtleCrypto)를 사용해 실제 SHA-256을 계산한다.
 */
export async function sha256(input: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  const digest = await crypto.subtle.digest('SHA-256', data);
  const bytes = Array.from(new Uint8Array(digest));
  return bytes.map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** 블록 하나를 이루는 필드들을 정규화된 문자열로 직렬화한다. */
export function serializeForHash(payload: Record<string, unknown>): string {
  return JSON.stringify(payload, Object.keys(payload).sort());
}
