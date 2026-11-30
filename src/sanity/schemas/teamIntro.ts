import { defineType, defineField } from "sanity";

export const teamIntroSchema = defineType({
  name: "teamIntro",
  title: "Team — Testo introduttivo",
  type: "document",
  fields: [
    defineField({
      name: "text",
      title: "Testo introduttivo",
      type: "array",
      of: [{ type: "block" }],
      description: "Testo che appare in cima alla pagina Team, sopra le foto",
    }),
  ],
});
