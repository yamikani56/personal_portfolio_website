import { Prism } from "prism-react-renderer";

export const codeExamples = [
  {
    language: "JavaScript",
    icon: "JS",
    category: "general",
    prismLanguage: "javascript",
    fileName: "developer.js",
    code: `const developer = {
  name: "Yamikani Mnenula",
  role: "Full Stack Developer",
  loves: ["React", "design"],
  motto: "Always learning something new.",
}

console.log(developer);`,
  },
  {
    language: "C",
    icon: "C",
    category: "systems",
    prismLanguage: "c",
    fileName: "developer.c",
    code: `#include <stdio.h>

int main(void) {
  const char *name = "Yamikani Mnenula";
  const char *role = "Full Stack Developer";
  const char *loves[] = {"React", "design"};
  const char *motto = "Always learning something new.";

  printf("Name: %s\\nRole: %s\\nLoves: %s, %s\\nMotto: %s\\n",
         name, role, loves[0], loves[1], motto);
  return 0;
}`,
  },
  {
    language: "C#",
    icon: "C#",
    category: "application-data",
    prismLanguage: "csharp",
    fileName: "Developer.cs",
    code: `using System;

class Developer {
  static void Main() {
    string name = "Yamikani Mnenula";
    string role = "Full Stack Developer";
    string[] loves = { "React", "design" };
    string motto = "Always learning something new.";

    Console.WriteLine($"Name: {name}");
    Console.WriteLine($"Role: {role}");
    Console.WriteLine($"Loves: {string.Join(", ", loves)}");
    Console.WriteLine($"Motto: {motto}");
  }
}`,
  },
  {
    language: "Python",
    icon: "Py",
    category: "general",
    prismLanguage: "python",
    fileName: "developer.py",
    code: `developer = {
    "name": "Yamikani Mnenula",
    "role": "Full Stack Developer",
    "loves": ["React", "design"],
    "motto": "Always learning something new.",
}

print(developer)`,
  },
  {
    language: "SQL",
    icon: "SQL",
    category: "application-data",
    prismLanguage: "sql",
    fileName: "developer.sql",
    code: `SELECT
  'Yamikani Mnenula' AS name,
  'Full Stack Developer' AS role,
  'React, design' AS loves,
  'Always learning something new.' AS motto;`,
  },
  {
    language: "C++",
    icon: "C++",
    category: "systems",
    prismLanguage: "cpp",
    fileName: "developer.cpp",
    code: `#include <iostream>
#include <string>
#include <vector>

struct Developer {
  std::string name;
  std::string role;
  std::vector<std::string> loves;
  std::string motto;
};

int main() {
  Developer developer{
      "Yamikani Mnenula",
      "Full Stack Developer",
      {"React", "design"},
      "Always learning something new."};

  std::cout << "Name: " << developer.name << "\\n";
  std::cout << "Role: " << developer.role << "\\n";
  std::cout << "Loves: " << developer.loves[0] << ", "
            << developer.loves[1] << "\\n";
  std::cout << "Motto: " << developer.motto << "\\n";
  return 0;
}`,
  },
];

Prism.languages.csharp = Prism.languages.extend("clike", {
  keyword:
    /\b(?:abstract|as|base|bool|break|byte|case|catch|char|checked|class|const|continue|decimal|default|delegate|do|double|else|enum|event|explicit|extern|false|finally|fixed|float|for|foreach|goto|if|implicit|in|int|interface|internal|is|lock|long|namespace|new|null|object|operator|out|override|params|private|protected|public|readonly|ref|return|sbyte|sealed|short|sizeof|stackalloc|static|string|struct|switch|this|throw|try|typeof|uint|ulong|unchecked|unsafe|ushort|using|var|virtual|void|volatile|while)\b/,
  boolean: /\b(?:false|true|null)\b/,
  "class-name": [
    {
      pattern: /(\b(?:class|struct|interface|enum)\s+)\w+/,
      lookbehind: true,
    },
    /\b[A-Z]\w*(?=\.)/,
  ],
});

export const projects = [
  {
    title: "Nthambi Microfinance App",
    status: "Complete",
    href: "/project%20showcase%20sites/nthambi%20micro%20credit/index.html",
    description:
      "A cross-platform microfinance management application built with React Native and Supabase. It enables loan officers to register borrowers, create and track loans, manage collateral and guarantors, record repayments, and generate portfolio reports. The system includes role-based administrator access, secure private document storage, payment approval workflows, overdue penalties, bilingual support, and Excel exports for financial reporting.",
    technologies: [
      "React Native",
      "Supabase",
      "Microfinance",
      "Excel exports",
      "Bilingual support",
    ],
  },
  {
    title: "Youth Mentor",
    status: "In progress",
    description:
      "An offline-first mobile platform built to support agricultural communities and microfinance operations in Malawi. It enables staff to manage farmer profiles, loans, repayments, guarantors, collateral, and financial records reliably with limited or no internet connectivity. Built with React Native and SQLite for a responsive, low-data mobile experience, its modular architecture allows future integration of weather, soil analysis, seed quality, and agricultural advisory features.",
    technologies: [
      "React Native",
      "SQLite",
      "Offline-first",
      "Agriculture",
      "Microfinance",
    ],
  },
];

export const skillGroups = [
  {
    title: "General-purpose",
    skills: codeExamples.filter((language) => language.category === "general"),
  },
  {
    title: "Systems programming",
    skills: codeExamples.filter((language) => language.category === "systems"),
  },
  {
    title: "Application & data",
    skills: codeExamples.filter(
      (language) => language.category === "application-data",
    ),
  },
];
