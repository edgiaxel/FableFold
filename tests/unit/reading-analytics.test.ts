import { describe, expect, it } from "vitest";
import {
  addDaysIsoDate,
  buildReadingAnalyticsSummary,
  computeStreaks,
  formatHourLabel,
  formatReadingDuration,
  isValidIsoDate,
} from "@/lib/reader/analytics";

describe("reading analytics math", () => {
  it("validates and shifts ISO dates safely", () => {
    expect(isValidIsoDate("2026-12-12")).toBe(true);
    expect(isValidIsoDate("2026-02-30")).toBe(false);
    expect(isValidIsoDate("12-12-2026")).toBe(false);
    expect(addDaysIsoDate("2026-12-12", -2)).toBe("2026-12-10");
    expect(addDaysIsoDate("2026-12-31", 1)).toBe("2027-01-01");
  });

  it("formats reading durations and hours cleanly", () => {
    expect(formatReadingDuration(0)).toBe("0m");
    expect(formatReadingDuration(25)).toBe("<1m");
    expect(formatReadingDuration(900)).toBe("15m");
    expect(formatReadingDuration(3600)).toBe("1h");
    expect(formatReadingDuration(5100)).toBe("1h 25m");

    expect(formatHourLabel(0)).toBe("12 AM");
    expect(formatHourLabel(9)).toBe("9 AM");
    expect(formatHourLabel(12)).toBe("12 PM");
    expect(formatHourLabel(22)).toBe("10 PM");
  });

  it("computes current and longest streaks accurately", () => {
    expect(computeStreaks([], "2026-12-12")).toEqual({
      currentStreakDays: 0,
      longestStreakDays: 0,
    });

    // Streak of 4 earlier in month, plus active 2-day streak ending yesterday
    const dates = [
      "2026-12-01",
      "2026-12-02",
      "2026-12-03",
      "2026-12-04",
      "2026-12-10",
      "2026-12-11",
    ];
    expect(computeStreaks(dates, "2026-12-12")).toEqual({
      currentStreakDays: 2,
      longestStreakDays: 4,
    });

    // Broken streak (last read 3 days ago)
    expect(computeStreaks(["2026-12-08", "2026-12-09"], "2026-12-12")).toEqual({
      currentStreakDays: 0,
      longestStreakDays: 2,
    });
  });

  it("aggregates totals, time-of-day, pace, top stories, and top genres", () => {
    const hourlyNight = new Array<number>(24).fill(0);
    hourlyNight[22] = 1200; // 20m at 10 PM
    hourlyNight[9] = 600; // 10m at 9 AM

    const hourlyEvening = new Array<number>(24).fill(0);
    hourlyEvening[20] = 600; // 10m at 8 PM

    const summary = buildReadingAnalyticsSummary({
      todayDate: "2026-12-12",
      trailingDays: 7,
      stories: [
        {
          id: "s1",
          title: "The Four Crowns",
          slug: "the-four-crowns",
          genres: ["Fantasy", "Political"],
          chapterCount: 32,
          totalWordCount: 64000,
        },
        {
          id: "s2",
          title: "Quiet Winter",
          slug: "quiet-winter",
          genres: ["Slice of Life"],
          chapterCount: 10,
          totalWordCount: 15000,
        },
      ],
      dailyRows: [
        {
          storyId: "s1",
          activityDate: "2026-12-12",
          activeSeconds: 1800,
          sessionsCount: 2,
          hourlySeconds: hourlyNight,
        },
        {
          storyId: "s2",
          activityDate: "2026-12-11",
          activeSeconds: 600,
          sessionsCount: 1,
          hourlySeconds: hourlyEvening,
        },
      ],
      chapterReads: [
        {
          storyId: "s1",
          chapterId: "c1",
          activeSeconds: 600, // 10 min for 2000 words -> 200 wpm
          maxProgress: 1,
          completedAt: "2026-12-12T15:00:00Z",
          lastReadAt: "2026-12-12T15:00:00Z",
          wordCount: 2000,
        },
        {
          storyId: "s2",
          chapterId: "c2",
          activeSeconds: 300,
          maxProgress: 0.5,
          completedAt: null,
          lastReadAt: "2026-12-11T13:00:00Z",
          wordCount: 1000,
        },
      ],
    });

    expect(summary.totalActiveSeconds).toBe(2400);
    expect(summary.todaySeconds).toBe(1800);
    expect(summary.last7DaysSeconds).toBe(2400);
    expect(summary.totalSessions).toBe(3);
    expect(summary.avgSessionSeconds).toBe(800);
    expect(summary.currentStreakDays).toBe(2);
    expect(summary.chaptersStarted).toBe(2);
    expect(summary.chaptersCompleted).toBe(1);
    expect(summary.estimatedWordsRead).toBe(2500);
    expect(summary.estimatedWpm).toBe(200);
    expect(summary.peakHour).toBe(22);
    expect(summary.dailySeries).toHaveLength(7);
    expect(summary.topStories[0]?.storyId).toBe("s1");
    expect(summary.topGenres[0]).toMatchObject({
      genre: "Fantasy",
      activeSeconds: 1800,
    });
    expect(summary.timeOfDay.find((b) => b.key === "night")?.percentage).toBe(50);
  });
});
