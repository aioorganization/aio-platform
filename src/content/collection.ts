export const photos = [
  ["medical-packing", "Packing with care", "Volunteers pack medical supplies for children."],
  ["infant-care", "Baby care kits", "A volunteer hands over a box of baby supplies."],
  ["aid-delivery", "Ready for delivery", "Volunteers load a van with boxes of supplies."],
  ["orientation", "Learning together", "Participants at a training session."],
  ["hamper", "Inside a food hamper", "A hamper with canned goods, rice and lentils."],
] as const;
export const wishes = [
  "Your kindness travels further than you know.",
  "Thank you for always making room at your table.",
  "Your generosity taught me how to give.",
  "In memory of the light you brought into our lives.",
];
// Add only text cleared by the person named and approved by AIO for public display.
export const tributes: { alias: string; message: string }[] = [];
