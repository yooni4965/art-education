import { useState, useCallback, useEffect } from 'react';

// ── Interfaces ──────────────────────────────────────────────────────────────

export interface UserBehavior {
  // Level 1: 관심사
  interests: string[];

  // Level 2: 클릭 기반
  clickedArticles: string[];
  clickedCategories: Record<string, number>;

  // Level 3: 행동 기반
  readArticles: { id: string; dwellTime: number; scrollDepth: number }[];
  savedArticles: string[];
  preferredReadingStyle: 'deep-read' | 'quick-scan' | 'save-for-later' | null;

  // 부정 신호
  dislikedArticles: string[];
  dislikedCategories: Record<string, number>;

  // Level 4: 의도 + 상황
  lastActiveTime: string;
  sessionCount: number;
  recentSearches: string[];
}

export interface PersonalizationLevel {
  level: 1 | 2 | 3 | 4;
  label: string;
  description: string;
}

// ── Constants ───────────────────────────────────────────────────────────────

const STORAGE_KEY = 'curix_personalization';

const DEFAULT_BEHAVIOR: UserBehavior = {
  interests: [],
  clickedArticles: [],
  clickedCategories: {},
  readArticles: [],
  savedArticles: [],
  preferredReadingStyle: null,
  dislikedArticles: [],
  dislikedCategories: {},
  lastActiveTime: new Date().toISOString(),
  sessionCount: 0,
  recentSearches: [],
};

// ── Helpers ─────────────────────────────────────────────────────────────────

function loadBehavior(): UserBehavior {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as UserBehavior;
    }
  } catch {
    // corrupted data – fall through to default
  }
  return { ...DEFAULT_BEHAVIOR };
}

function saveBehavior(behavior: UserBehavior): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(behavior));
}

function inferReadingStyle(
  readArticles: UserBehavior['readArticles'],
  savedArticles: string[],
): UserBehavior['preferredReadingStyle'] {
  if (readArticles.length === 0) return null;

  const avgDwell =
    readArticles.reduce((sum, a) => sum + a.dwellTime, 0) / readArticles.length;
  const avgScroll =
    readArticles.reduce((sum, a) => sum + a.scrollDepth, 0) / readArticles.length;

  if (savedArticles.length > readArticles.length * 0.5) return 'save-for-later';
  if (avgDwell > 120 && avgScroll > 0.7) return 'deep-read';
  return 'quick-scan';
}

// ── Hook ────────────────────────────────────────────────────────────────────

export function usePersonalization() {
  const [behavior, setBehavior] = useState<UserBehavior>(loadBehavior);

  // Bump session count on first mount
  useEffect(() => {
    setBehavior((prev) => {
      const updated: UserBehavior = {
        ...prev,
        sessionCount: prev.sessionCount + 1,
        lastActiveTime: new Date().toISOString(),
      };
      saveBehavior(updated);
      return updated;
    });
  }, []);

  // ── Mutators ────────────────────────────────────────────────────────────

  const persist = useCallback((next: UserBehavior) => {
    saveBehavior(next);
    setBehavior(next);
  }, []);

  const trackClick = useCallback(
    (articleId: string, category: string) => {
      setBehavior((prev) => {
        const clickedArticles = prev.clickedArticles.includes(articleId)
          ? prev.clickedArticles
          : [...prev.clickedArticles, articleId];

        const clickedCategories = {
          ...prev.clickedCategories,
          [category]: (prev.clickedCategories[category] ?? 0) + 1,
        };

        const next: UserBehavior = {
          ...prev,
          clickedArticles,
          clickedCategories,
          lastActiveTime: new Date().toISOString(),
        };
        saveBehavior(next);
        return next;
      });
    },
    [],
  );

  const trackRead = useCallback(
    (articleId: string, dwellTime: number, scrollDepth: number) => {
      setBehavior((prev) => {
        const existing = prev.readArticles.find((a) => a.id === articleId);
        const readArticles = existing
          ? prev.readArticles.map((a) =>
              a.id === articleId
                ? { id: articleId, dwellTime: Math.max(a.dwellTime, dwellTime), scrollDepth: Math.max(a.scrollDepth, scrollDepth) }
                : a,
            )
          : [...prev.readArticles, { id: articleId, dwellTime, scrollDepth }];

        const preferredReadingStyle = inferReadingStyle(readArticles, prev.savedArticles);

        const next: UserBehavior = {
          ...prev,
          readArticles,
          preferredReadingStyle,
          lastActiveTime: new Date().toISOString(),
        };
        saveBehavior(next);
        return next;
      });
    },
    [],
  );

  const trackSave = useCallback(
    (articleId: string) => {
      setBehavior((prev) => {
        if (prev.savedArticles.includes(articleId)) return prev;

        const savedArticles = [...prev.savedArticles, articleId];
        const preferredReadingStyle = inferReadingStyle(prev.readArticles, savedArticles);

        const next: UserBehavior = {
          ...prev,
          savedArticles,
          preferredReadingStyle,
          lastActiveTime: new Date().toISOString(),
        };
        saveBehavior(next);
        return next;
      });
    },
    [],
  );

  const trackDislike = useCallback(
    (articleId: string, category: string) => {
      setBehavior((prev) => {
        const dislikedArticles = prev.dislikedArticles.includes(articleId)
          ? prev.dislikedArticles
          : [...prev.dislikedArticles, articleId];

        const dislikedCategories = {
          ...prev.dislikedCategories,
          [category]: (prev.dislikedCategories[category] ?? 0) + 1,
        };

        const next: UserBehavior = {
          ...prev,
          dislikedArticles,
          dislikedCategories,
          lastActiveTime: new Date().toISOString(),
        };
        saveBehavior(next);
        return next;
      });
    },
    [],
  );

  const trackSearch = useCallback(
    (query: string) => {
      setBehavior((prev) => {
        const recentSearches = [
          query,
          ...prev.recentSearches.filter((s) => s !== query),
        ].slice(0, 20);

        const next: UserBehavior = {
          ...prev,
          recentSearches,
          lastActiveTime: new Date().toISOString(),
        };
        saveBehavior(next);
        return next;
      });
    },
    [],
  );

  const setInterests = useCallback(
    (tags: string[]) => {
      setBehavior((prev) => {
        const next: UserBehavior = {
          ...prev,
          interests: tags,
          lastActiveTime: new Date().toISOString(),
        };
        saveBehavior(next);
        return next;
      });
    },
    [],
  );

  const resetBehavior = useCallback(() => {
    const fresh: UserBehavior = { ...DEFAULT_BEHAVIOR };
    saveBehavior(fresh);
    setBehavior(fresh);
  }, []);

  // ── Derived ─────────────────────────────────────────────────────────────

  const getPersonalizationLevel = useCallback((): 1 | 2 | 3 | 4 => {
    const totalInteractions =
      behavior.clickedArticles.length +
      behavior.readArticles.length +
      behavior.savedArticles.length;

    // Level 4: 풍부한 데이터 — 10+ 상호작용, 검색 기록, 2+ 세션
    if (
      totalInteractions >= 10 &&
      behavior.recentSearches.length > 0 &&
      behavior.sessionCount >= 2
    ) {
      return 4;
    }

    // Level 3: 행동 기반 — 읽은 글 5개 이상 (체류시간 데이터 포함)
    if (behavior.readArticles.length >= 5) {
      return 3;
    }

    // Level 2: 클릭 기반 — 클릭한 글 3개 이상
    if (behavior.clickedArticles.length >= 3) {
      return 2;
    }

    // Level 1: 관심사만 있거나 데이터 없음
    return 1;
  }, [behavior]);

  const getRecommendationReason = useCallback(
    (articleId: string): PersonalizationLevel => {
      const level = getPersonalizationLevel();

      switch (level) {
        case 4: {
          const context = getCurrentContext();
          const contextLabel =
            context === 'morning'
              ? '아침'
              : context === 'lunch'
                ? '점심'
                : context === 'evening'
                  ? '저녁'
                  : '주말';
          return {
            level: 4,
            label: '맞춤 추천',
            description: `${contextLabel} 시간대 이용 패턴과 최근 관심사를 종합해 추천했어요`,
          };
        }
        case 3: {
          const style =
            behavior.preferredReadingStyle === 'deep-read'
              ? '깊이 읽기'
              : behavior.preferredReadingStyle === 'quick-scan'
                ? '빠른 훑기'
                : '저장 후 읽기';
          return {
            level: 3,
            label: '행동 기반 추천',
            description: `${style} 스타일에 맞춰 추천했어요`,
          };
        }
        case 2: {
          const topCategory = Object.entries(behavior.clickedCategories).sort(
            ([, a], [, b]) => b - a,
          )[0];
          const categoryName = topCategory ? topCategory[0] : '관심';
          return {
            level: 2,
            label: '클릭 기반 추천',
            description: `자주 클릭한 "${categoryName}" 카테고리를 기반으로 추천했어요`,
          };
        }
        case 1:
        default:
          return {
            level: 1,
            label: '관심사 기반',
            description:
              behavior.interests.length > 0
                ? `선택한 관심사 "${behavior.interests.slice(0, 2).join(', ')}"를 기반으로 추천했어요`
                : '인기 콘텐츠를 기반으로 추천했어요',
          };
      }
    },
    [behavior, getPersonalizationLevel],
  );

  const getCurrentContext = useCallback((): 'morning' | 'lunch' | 'evening' | 'weekend' => {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 6 = Saturday
    if (day === 0 || day === 6) return 'weekend';

    const hour = now.getHours();
    if (hour >= 6 && hour < 11) return 'morning';
    if (hour >= 11 && hour < 14) return 'lunch';
    return 'evening';
  }, []);

  // ── Public API ──────────────────────────────────────────────────────────

  return {
    behavior,
    trackClick,
    trackRead,
    trackSave,
    trackDislike,
    trackSearch,
    setInterests,
    getPersonalizationLevel,
    getRecommendationReason,
    getCurrentContext,
    resetBehavior,
  } as const;
}

export default usePersonalization;
