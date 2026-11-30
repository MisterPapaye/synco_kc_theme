import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "./KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "login.ftl" });

const meta = {
    title: "login/login.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithInvalidCredential: Story = {
    args: {
        kcContext: {
            login: { username: "jean.dupont@example.com" },
            messagesPerField: {
                existsError: (field: string, ...otherFields: string[]) =>
                    ["username", "password"].some(f => [field, ...otherFields].includes(f)),
                get: () => "Identifiant ou mot de passe invalide."
            }
        }
    }
};
