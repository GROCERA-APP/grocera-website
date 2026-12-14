import type { LegalSection } from "@/types";

export const accountDeletionSections: LegalSection[] = [
  {
    id: "how-to-delete",
    number: "1",
    title: "How to Delete Your Grocera Account",
    content: [
      "At Grocera, we respect your privacy and your right to control your personal information. Customers can request the permanent deletion of their Grocera accounts whenever they choose.",
    ],
  },
  {
    id: "steps-to-delete",
    number: "2",
    title: "Steps to Delete Your Account",
    content: ["To delete your Grocera account:"],
    listType: "number",
    bullets: [
      "Open the Grocera App on your device.",
      "Navigate to your Profile.",
      "Select Password & Security and the Delete Account option.",
      "Follow the on-screen instructions to confirm your request.",
      "Once confirmed, your account deletion request will be processed.",
    ],
  },
  {
    id: "what-happens",
    number: "3",
    title: "What Happens When You Delete Your Account?",
    content: [],
    listType: "bullet",
    bullets: [
      "Your account will be permanently deleted.",
      "Your personal account information will be disabled from our active systems, subject to applicable legal and regulatory requirements.",
      "You will no longer be able to access your account or associated services.",
      "Certain transaction records and data may be retained where required by applicable laws and regulations.",
    ],
  },
  {
    id: "delete-via-support",
    number: "4",
    title: "Delete Your Account via Customer Support",
    content: [
      "Also, you can delete your account via the website through our customer support.",
    ],
    action: {
      prefix:
        "Please contact the Grocera Support Team through our official email ",
      linkLabel: "Support@mygrocera.com",
      href: "mailto:Support@mygrocera.com?subject=Delete%20Account",
      suffix: ' with the Subject "Delete Account".',
    },
  },
];
