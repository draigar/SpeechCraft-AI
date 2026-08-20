"use server";

import { prisma } from "@/lib/prisma";
import type { GuidePersona } from "@/lib/constants";

// Re-export needed for type inference
export type { GuidePersona };

export async function createUser(name: string, guidePersona: GuidePersona) {
  const user = await prisma.user.create({
    data: { name, guidePersona },
  });
  return user;
}

export async function getUser(id: string) {
  return prisma.user.findUnique({
    where: { id },
    include: { logs: true, challenges: true },
  });
}

export async function createSpeechLog(data: {
  userId: string;
  modeType: string;
  modeName: string;
  userInputText?: string;
  botOutputText?: string;
}) {
  return prisma.speechLog.create({ data });
}

export async function updateChallengeProgress(data: {
  userId: string;
  modeName: string;
  challengeType: string;
  status: string;
  attempts?: number;
}) {
  const existing = await prisma.challengeProgress.findFirst({
    where: {
      userId: data.userId,
      modeName: data.modeName,
      challengeType: data.challengeType,
    },
  });

  if (existing) {
    return prisma.challengeProgress.update({
      where: { id: existing.id },
      data: {
        status: data.status,
        attempts: data.attempts ?? existing.attempts + 1,
        completedAt: data.status === "SUCCESS" ? new Date() : null,
      },
    });
  }

  return prisma.challengeProgress.create({
    data: {
      ...data,
      attempts: data.attempts ?? 1,
    },
  });
}

export async function getAllUsers() {
  return prisma.user.findMany({
    include: {
      logs: { orderBy: { timestamp: "desc" } },
      challenges: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getRecentLogs(limit = 50) {
  return prisma.speechLog.findMany({
    include: { user: true },
    orderBy: { timestamp: "desc" },
    take: limit,
  });
}

export async function getStats() {
  const totalUsers = await prisma.user.count();
  const totalLogs = await prisma.speechLog.count();
  const totalChallenges = await prisma.challengeProgress.count();
  const successfulChallenges = await prisma.challengeProgress.count({
    where: { status: "SUCCESS" },
  });

  const guideBreakdown = await prisma.user.groupBy({
    by: ["guidePersona"],
    _count: { id: true },
  });

  const modeBreakdown = await prisma.speechLog.groupBy({
    by: ["modeName"],
    _count: { id: true },
  });

  return {
    totalUsers,
    totalLogs,
    totalChallenges,
    successfulChallenges,
    successRate:
      totalChallenges > 0
        ? Math.round((successfulChallenges / totalChallenges) * 100)
        : 0,
    guideBreakdown: guideBreakdown.map((g) => ({
      persona: g.guidePersona,
      count: g._count.id,
    })),
    modeBreakdown: modeBreakdown.map((m) => ({
      mode: m.modeName,
      count: m._count.id,
    })),
  };
}
