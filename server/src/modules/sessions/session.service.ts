import { Session } from "./session.model.js";

export async function createSession(data: any) {
  const session = await Session.create(data);
  return session;
}

export async function listSessions(userId: string) {
  return Session.find({ user_id: userId }).sort({ createdAt: -1 });
}

export async function getSessionById(id: string) {
  return Session.findById(id);
}
