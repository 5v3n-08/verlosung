import { v4 } from "uuid";
import fs from "node:fs";

const storage = useStorage();

interface History {
  id: string;
  value: number;
}
type HistoryList = History[];

export default defineEventHandler(async (event) => {
  if (event.req.method === "GET") {
    const history = (await storage.getItem<HistoryList>("history")) ?? [];
    return {
      number: history[history.length - 1],
      history: history.slice(0, history.length - 1).slice(-3),
    };
  }
  if (event.req.method === "POST") {
    const { number } = await readBody(event);
    const history = (await storage.getItem<HistoryList>("history")) ?? [];
    history.push({ id: v4(), value: number });
    storage.setItem("history", history);

    return {
      number: history[history.length - 1],
      history: history.slice(0, history.length - 1).slice(-3),
    };
  }
  if (event.req.method === "DELETE") {
    const { id } = await readBody(event);
    let history = (await storage.getItem<HistoryList>("history")) ?? [];

    const index = history.findIndex((item) => item.id === id);
    if (index >= 0) {
      history.splice(index, 1);
      storage.setItem("history", history);
    }

    return {
      number: history[history.length - 1],
      history: history.slice(0, history.length - 1).slice(-3),
    };
  }
  if (event.req.method === "PATCH") {
    let history = (await storage.getItem<HistoryList>("history")) ?? [];

    const stringToSave = `Runde wurde beendet um ${new Date().toLocaleString()} mit folgenden Losen: ${history
      .map((item) => item.value)
      .join(", ")}`;
    fs.appendFileSync("history.txt", `${stringToSave}.\n`);

    await storage.setItem("history", []);
    history = (await storage.getItem<HistoryList>("history")) ?? [];
    return {
      number: history[history.length - 1],
      history: history.slice(0, history.length - 1).slice(-3),
    };
  }
});
