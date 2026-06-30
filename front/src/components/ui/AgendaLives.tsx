"use client";

import React, { useState, useEffect } from "react";
import { getLiveSchedule, LiveScheduleItem } from "../../services/api";
import styles from "./AgendaLives.module.css";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isActive: boolean;
}

interface NextStreamInfo {
  date: Date;
  item: LiveScheduleItem;
}

// Configured streams based on Day of Week (0 = Sunday, 1 = Monday, 2 = Tuesday, etc.)
// Schedule:
// - Tuesday (Terça-feira): Day 2, 19:00
// - Thursday (Quinta-feira): Day 4, 19:00
// - Saturday (Sábado): Day 6, 15:00
const STREAM_TARGETS = [
  { day: 2, hour: 19, minute: 0, id: "s1" },
  { day: 4, hour: 19, minute: 0, id: "s2" },
  { day: 6, hour: 15, minute: 0, id: "s3" },
];

function calculateNextStream(schedule: LiveScheduleItem[]): NextStreamInfo | null {
  if (schedule.length === 0) return null;
  const now = new Date();
  let closestTarget: Date | null = null;
  let closestItem: LiveScheduleItem | null = null;

  for (const target of STREAM_TARGETS) {
    const item = schedule.find((s) => s.id === target.id);
    if (!item) continue;

    const targetDate = new Date(now);
    const currentDay = now.getDay();
    let daysToAdd = target.day - currentDay;

    // If target day is today but already past time, or target day is before today
    if (daysToAdd < 0 || (daysToAdd === 0 && (now.getHours() > target.hour || (now.getHours() === target.hour && now.getMinutes() >= target.minute)))) {
      daysToAdd += 7;
    }

    targetDate.setDate(now.getDate() + daysToAdd);
    targetDate.setHours(target.hour, target.minute, 0, 0);

    if (!closestTarget || targetDate.getTime() < closestTarget.getTime()) {
      closestTarget = targetDate;
      closestItem = item;
    }
  }

  if (closestTarget && closestItem) {
    return { date: closestTarget, item: closestItem };
  }
  return null;
}

export default function AgendaLives() {
  const [schedule, setSchedule] = useState<LiveScheduleItem[]>([]);
  const [nextStream, setNextStream] = useState<NextStreamInfo | null>(null);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0, isActive: false });

  useEffect(() => {
    getLiveSchedule().then((items) => {
      setSchedule(items);
      const next = calculateNextStream(items);
      setNextStream(next);
    });
  }, []);

  // Update Countdown Timer
  useEffect(() => {
    if (!nextStream) return;

    const updateTimer = () => {
      const difference = nextStream.date.getTime() - new Date().getTime();

      if (difference <= 0) {
        // Stream time reached! Let's recalculate next stream
        const next = calculateNextStream(schedule);
        setNextStream(next);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isActive: false });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isActive: true,
      });
    };

    updateTimer();
    const intervalId = setInterval(updateTimer, 1000);

    return () => clearInterval(intervalId);
  }, [nextStream, schedule]);

  return (
    <section className={styles.container} aria-labelledby="schedule-heading">
      <h2 id="schedule-heading" className="sr-only">Agenda de Lives e Próxima Transmissão</h2>

      {/* Countdown Card */}
      {nextStream && timeLeft.isActive && (
        <div className={styles.countdownCard}>
          <div className={styles.countdownInfo}>
            <span className={styles.nextLiveTag}>▶️ Próxima Live</span>
            <h3 className={styles.liveTopic}>{nextStream.item.topic}</h3>
            <p style={{ margin: 0 }}>
              No canal da <strong>{nextStream.item.platform}</strong> &bull; {nextStream.item.dayOfWeek} às{" "}
              {nextStream.item.time.split(" - ")[0]}
            </p>
          </div>

          <div
            className={styles.timerGrid}
            role="timer"
            aria-label={`Tempo restante para a próxima live: ${timeLeft.days} dias, ${timeLeft.hours} horas, ${timeLeft.minutes} minutos e ${timeLeft.seconds} segundos`}
          >
            <div className={styles.timerUnit}>
              <span className={styles.timerNum}>{String(timeLeft.days).padStart(2, "0")}</span>
              <span className={styles.timerLabel}>dias</span>
            </div>
            <div className={styles.timerUnit}>
              <span className={styles.timerNum}>{String(timeLeft.hours).padStart(2, "0")}</span>
              <span className={styles.timerLabel}>horas</span>
            </div>
            <div className={styles.timerUnit}>
              <span className={styles.timerNum}>{String(timeLeft.minutes).padStart(2, "0")}</span>
              <span className={styles.timerLabel}>minutos</span>
            </div>
            <div className={styles.timerUnit}>
              <span className={styles.timerNum}>{String(timeLeft.seconds).padStart(2, "0")}</span>
              <span className={styles.timerLabel}>segundos</span>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Grid */}
      <div>
        <h3 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", borderBottom: "1px solid var(--glass-border)", paddingBottom: "0.5rem" }}>
          Calendário Semanal
        </h3>
        <div className={styles.scheduleGrid}>
          {schedule.map((item) => (
            <div key={item.id} className={styles.scheduleCard} tabIndex={0}>
              <div className={styles.dayTitle}>
                <span>{item.dayOfWeek}</span>
                <span className={styles.time}>{item.time.split(" - ")[0]}</span>
              </div>
              <p className={styles.topic}>{item.topic}</p>
              <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className={styles.cardPlatform}>{item.platform}</span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{ fontSize: "0.8rem", padding: "0.4rem 0.8rem" }}
                >
                  Assistir
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
