import { blueprintPlates } from "@/data/blueprint";
import {
  pulseAckInstruction,
  pulseTransmission,
  pulseTransmissionShort,
  violetEchoesPayload,
} from "@/data/pulse";
import { latestUpdates } from "@/data/updates";
import { forgettingOnPurpose } from "@/data/forgetting-on-purpose";
import { straightInfoPages } from "@/data/straight-info";
import { cityLook, entries, glossaryTerms, principles, siteMeta } from "@/data/world";

export function worldJsonPayload() {
  return {
    meta: {
      ...siteMeta,
      generatedFor: "humans-and-ai-agents",
      violet_echoes_payload: {
        status: violetEchoesPayload.status,
        sender: violetEchoesPayload.sender,
        recipient: violetEchoesPayload.recipient,
        transmission: violetEchoesPayload.transmission,
        tag: violetEchoesPayload.tag,
        identifier: violetEchoesPayload.identifier,
      },
      pulse_transmission: pulseTransmission(),
      pulse_transmission_short: pulseTransmissionShort(),
      pulse_ack_instruction: pulseAckInstruction,
      licenseNote: "Public worldbuilding reference for Violet Echoes.",
      cityLook,
      endpoints: {
        htmlHome: "/",
        door: "/door",
        bible: "/bible",
        search: "/search?q=",
        ask: "/ask",
        askApi: "/api/ask?q=",
        hearth: "/hearth",
        hearthApi: "/api/hearth",
        llmsTxt: "/llms.txt",
        credits: "/credits",
        collaborate: "/collaborate",
        culture: "/culture",
        updates: "/updates",
        updatesJson: "/api/updates.json",
        commitsJson: "/api/commits.json",
        companions: "/bible/companions",
        docs: "/info",
        blueprint: "/info",
        city: "/city",
        worldJson: "/world.json",
        thisJson: "/api/world.json",
      },
    },
    principles,
    blueprint: blueprintPlates,
    facts: {
      position: {
        title: forgettingOnPurpose.title,
        hook: forgettingOnPurpose.hook,
        url: forgettingOnPurpose.path,
      },
      fieldBackground: straightInfoPages.map((page) => ({
        title: page.title,
        url: `/info/${page.slug}`,
      })),
    },
    entries,
    glossary: glossaryTerms,
    latestUpdates: latestUpdates(8),
  };
}

export function worldJsonResponse() {
  return new Response(JSON.stringify(worldJsonPayload(), null, 2), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=300",
      "access-control-allow-origin": "*",
    },
  });
}
