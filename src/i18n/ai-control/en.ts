import type { AiControlContent } from "./index";

export const en: AiControlContent = {
  seoTitle: "AI under control: how Rasbora limits what the assistant can do to equipment",
  description: "The AI proposes, the system checks, a person decides. Seven layers between the assistant and a valve: roles, Off / Confirm / Auto, proposals that expire, value limits, manual control, a fail-safe node, the log.",
  hero: {
    eyebrow: "AI under control",
    title: "The AI proposes. The system checks. You decide",
    lead: "A language model can be wrong, and it sounds convincing when it is. So Rasbora doesn't count on the AI behaving well. Seven layers stand between its advice and a valve, and each of them can say no.",
    facts: [
      "The AI has no tool to write a value straight to a device",
      "You set how much it may do, area by area",
      "A risky output is switched off by the node beside the machine, even when the server has gone silent",
    ],
    docs: "Documentation",
    demo: "Live demo",
    alt: "A night island in 3D: the AI's request flies to an aquarium through three gates of light, one request is stopped before the second",
  },
  more: "How it works",
  principles: {
    title: "Three rules behind it all",
    lead: "OWASP names three reasons why an AI ends up with too much power: too many functions, too many permissions, too much autonomy. Rasbora has a rule against each.",
    cards: [
      { title: "Fewer functions", text: "The AI works with processes, not with outputs: it proposes a setting or a command. Relays, valves and pumps are switched by the process, by its own rules." },
      { title: "Fewer permissions", text: "The AI has its own account and its own roles. It reads and changes only what they allow, and it can't be given the administrator's role." },
      { title: "Less autonomy", text: "By default every change waits for a person. The AI acts alone only where you have switched that on." },
    ],
    note: "The limits live in the code of the server and the nodes, not in the text sent to the model. They can't be talked round.",
  },
  layers: {
    eyebrow: "Seven layers",
    title: "What stands between the AI and a valve",
    lead: "A request passes the layers one after another. You set the first four; the system takes care of the rest.",
    items: [
      {
        id: "sees",
        title: "What the AI sees",
        text: ["The assistant works from its own account. Its roles decide which parts of the site it sees at all. What isn't in the role isn't in its answers either."],
        points: [
          "The assistant of one aquarium doesn't change another",
          "An outside agent connected over MCP has its own account, its own token and its own levels",
          "Whatever the AI reads is data, not orders: that is how it is instructed, and the other layers hold if it forgets",
        ],
        alt: "The AI's request goes to a check with a shield and only from there to a compressor and an aquarium; the line to a boiler under a dark dome with a padlock is stopped",
        more: "The assistant's access",
      },
      {
        id: "levels",
        title: "What it may do",
        text: ["Settings, control and installation each have a switch of their own. You set it for the whole system and for every process separately."],
        points: [
          "Off - the AI only reads and explains; it has no tool for changes",
          "Confirm - it prepares the change, a person applies it",
          "Auto - it acts on its own, under its own name; the other checks stay",
          "It never changes people's rights by itself: such a proposal always goes to a person who manages users",
        ],
        alt: "Three rotary switches: Off, Confirm and Auto",
        more: "Off, Confirm, Auto",
      },
      {
        id: "person",
        title: "A person's decision, while it still makes sense",
        text: [
          "A proposal arrives as a card: what will change, from which value to which, and why. One click accepts it, one click rejects it.",
          "But a proposal ages. An hour later the water may have cooled down already, and \"switch the heater off\" has become a mistake. So the card has a time limit, and before anything is applied the system itself reads again the readings it stood on.",
        ],
        points: [
          "A command waits 15 minutes, a setting a day; then the proposal expires and nothing happens",
          "The readings have moved, or a new alarm has come up - the card shows what, and asks again",
          "If someone has changed the same setting in the meantime, their edit isn't overwritten",
        ],
        alt: "A person thinking in front of a proposal card: 20 to 22, buttons to accept and reject, a clock beside it",
        more: "Conversations and proposals",
      },
      {
        id: "range",
        title: "The limits of a change",
        text: [
          "There are two. The first are written in the process's package and hold for everyone: a heater threshold of 250 °C instead of 25 is refused in any mode. They are wide and cut off the absurd.",
          "The second you set yourself, and only for the AI: from, to, the largest step in one change, or \"not for the AI\". For discus, say: the heater between 24 and 30 °C, 1 °C at a time, and hands off the pH threshold.",
        ],
        points: [
          "The aquarium package's limits: daily water change - 50 % at most",
          "The heater's threshold - 0 to 40 °C",
          "The pH at which CO2 is shut off - 4 to 9",
          "One fertilizer's dose - 1000 ml a day at most",
        ],
        alt: "A rail with a green stretch between two stops: the AI pulls the slider further, but it is held at MAX",
        more: "The aquarium's safety matrix",
      },
      {
        id: "manual",
        title: "The process and a person's hand",
        text: [
          "An accepted change goes to the process, not to the equipment. Every two seconds the process weighs it against the sensors and its own safety rules: CO2 stays shut when the pH is already too low, whoever asked for it.",
          "And manual control outranks everyone. Once you put a device in MANUAL, neither the process nor the AI moves it until you hand it back to AUTO yourself.",
        ],
        points: [
          "Forbidden states are checked before every write: two relays that must not be on together won't be",
          "A node that has restarted gets the current value at once, not the old one",
        ],
        alt: "A person holding the lever of a cabinet marked MANUAL, the AI waiting behind a barrier",
        more: "How control works",
      },
      {
        id: "valve",
        title: "The node has the last word",
        text: [
          "What matters most is decided beside the machine, in a small controller with no AI in it. The CO2 valve doesn't open \"until told to close\" - it opens for 60 seconds, and the process has to renew that again and again.",
          "The link is lost, the server hangs, the model gets it wrong - nobody renews, and the valve closes by itself.",
        ],
        points: [
          "A dose of fertilizer is a window in milliseconds too, and the node ends it on its own",
          "Going from manual back to AUTO doesn't repeat the last dose",
        ],
        alt: "A CO2 valve between a cylinder and an aquarium, a 60-second timer over it, the node that counts it below",
        more: "The node and its firmware",
      },
      {
        id: "log",
        title: "The trace that stays",
        text: ["Every proposal is recorded: who made it, why, what was to change, who decided and when. If it was accepted although the readings had changed, that is recorded too."],
        points: [
          "The command log names the AI as the source even when a person applied the change",
          "Conversations and every tool call can be read again",
          "A daily token limit keeps the assistant from running on without end",
        ],
        alt: "A long paper strip with markers on it: the AI, a person, accepted, rejected",
        more: "What is recorded",
      },
    ],
  },
  example: {
    eyebrow: "An example",
    title: "One piece of advice, and every place it can be stopped",
    lead: "The plants grow slowly, and the assistant suggests raising the CO2 target from 20 to 25 mg/L.",
    head: ["Where", "What is checked", "When it stops"],
    rows: [
      ["Roles", "May the AI configure this aquarium", "The aquarium isn't in its role"],
      ["Level", "Off, Confirm or Auto for settings", "Off: it can only explain in words"],
      ["Limits", "Your limits for the AI - say, up to 30 mg/L", "35 instead of 25: the server refuses"],
      ["A person", "The card \"20 → 25\" and the reason", "You rejected it, or a day has passed"],
      ["Second check", "The pH and the alarms now", "The pH has dropped: the card asks again"],
      ["The process", "The pH, the CO2 window, the safety rules", "The pH is under its threshold: the valve stays shut"],
      ["The node", "The 60-second lease", "Nobody renewed it: the valve closed by itself"],
    ],
    note: "Even accepted advice only changes the target. When to open the valve is up to the process.",
  },
  start: {
    title: "How to start",
    lead: "Trust in an AI should grow the way it does with a new colleague: step by step, and on results.",
    steps: [
      { title: "Let it read", text: "Off for every change. Ask about the history and the alarms, and see whether the answers match what you know." },
      { title: "Let it propose", text: "Confirm. After a few weeks the log shows how much of its advice you accepted and how much you rejected." },
      { title: "Give it one area", text: "Auto where a mistake is cheap and can be undone - the energy plan for the day, for example. Keep the safety settings on Confirm." },
    ],
  },
  honest: {
    eyebrow: "To be honest",
    title: "What this doesn't guarantee",
    cards: [
      { title: "The AI can be wrong within the limits", text: "Whether 25 mg/L suits your fish is for you to decide. The narrower the limits you gave it, the cheaper its mistake." },
      { title: "Narrow limits don't set themselves", text: "Until you set them, the AI has only the package's wide ones. Set them before you switch Auto on. They cover settings, not one-off commands." },
      { title: "\"Accept\" is easy to press unread", text: "People tend to agree with a machine. The card shows the reason and the difference, but it can't read them for you." },
      { title: "This is not a functional safety system", text: "The emergency stop, relief valves and the protection of people must be separate and work without Rasbora." },
    ],
  },
  sources: "Sources",
};
