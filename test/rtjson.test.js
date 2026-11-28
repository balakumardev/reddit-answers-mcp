import test from "node:test";
import assert from "node:assert/strict";

import { renderRichtextDocument } from "../src/rtjson.js";

test("renderRichtextDocument drops bare subreddit id nodes but keeps named ones", () => {
  const document = [
    { e: "par", c: [{ e: "text", t: "Answer" }] },
    {
      e: "ra:grid",
      c: [
        { e: "ra:subreddit", id: "t5_2rm65", c: [] },
        { e: "ra:subreddit", id: "t5_25mgeu", name: "r/MechanicalKeyboards", c: [] },
      ],
    },
  ];

  assert.equal(renderRichtextDocument(document), "Answer\n\nr/MechanicalKeyboards");
});
