
export const guides = [
  {
    slug: "getting-started",
    title: "Getting Started",
    category: "Basics",
    description: "An introduction to Chromebooks and ChromeOS.",
    sections: [
      {
        heading: "Welcome",
        content:
          "Welcome to Chromebook Hacks! This guide introduces you to ChromeOS and the features of your Chromebook."
      },
      {
        heading: "What is ChromeOS?",
        content:
          "ChromeOS is Google's operating system, designed around speed, security and simplicity."
      },
      {
        heading: "Explore your Chromebook",
        content:
          "Get familiar with your launcher, shelf, settings and built-in applications."
      }
    ]
  },
  {
    slug: "chromeos-basics",
    title: "ChromeOS Basics",
    category: "Basics",
    description: "Understand the essential features of ChromeOS.",
    sections: [
      {
        heading: "The desktop",
        content:
          "ChromeOS provides a desktop environment with a shelf, launcher and system tray."
      },
      {
        heading: "Settings",
        content:
          "Use the Settings application to configure your device, accounts and preferences."
      }
    ]
  },
  {
    slug: "linux-on-chromebook",
    title: "Linux on Chromebook",
    category: "Advanced",
    description: "An introduction to the Linux development environment.",
    sections: [
      {
        heading: "Introduction",
        content:
          "Many supported Chromebooks include a Linux development environment for running Linux applications."
      },
      {
        heading: "Getting started",
        content:
          "Check your Chromebook's compatibility and ChromeOS settings before enabling the Linux development environment."
      }
    ]
  },
  {
    slug: "troubleshooting",
    title: "Troubleshooting",
    category: "Help",
    description: "Find solutions to common Chromebook problems.",
    sections: [
      {
        heading: "Basic troubleshooting",
        content:
          "Start by checking your internet connection, available storage and ChromeOS updates."
      }
    ]
  }
];

export type Guide = (typeof guides)[number];
