export const tools = [{
  type: "function",
  name: "store_contact_info",
  description: "Stores contact information of a person, including their name, email, phone number, and company.",
  parameters: {
    type: "object",
    properties: {
      name: {
        type: "string",
        description: "Full name of the person, e.g., 'John Doe'."
      },
      email: {
        type: "string",
        description: "Email address of the person, e.g., 'john@example.com'."
      },
      phone: {
        type: "string",
        description: "Phone number of the person, e.g., '123-456-7890'."
      },
      company: {
        type: "string",
        description: "Company or organization the person is associated with, e.g., 'Tech Corp'."
      }
    },
    required: ["name", "email", "phone", "company"],
    additionalProperties: false
  }
}] as const;
